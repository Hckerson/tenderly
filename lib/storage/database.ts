import { open, type DB } from "@op-engineering/op-sqlite";
import { drizzle, type OPSQLiteDatabase } from "drizzle-orm/op-sqlite";
import { migrate } from "drizzle-orm/op-sqlite/migrator";
import { DATABASE_NAME } from "@/lib/constants";
import { databaseKey } from "./database-key";
import { MIGRATIONS } from "./migrations";
import * as schema from "./schema";

export type Database = OPSQLiteDatabase<typeof schema>;

export class EncryptionMissingError extends Error {
    override name = "EncryptionMissingError";
}

export const assertEncrypted = (connection: DB): void => {
    const version = connection.executeSync("PRAGMA cipher_version").rows[0]?.[
        "cipher_version"
    ];
    if (typeof version !== "string" || version.length === 0) {
        connection.close();
        throw new EncryptionMissingError(
            "SQLCipher is not compiled into this build",
        );
    }
};

let opening: Promise<Database> | null = null;

const openDatabase = async (): Promise<Database> => {
    const connection = open({
        name: DATABASE_NAME,
        encryptionKey: await databaseKey(),
    });
    assertEncrypted(connection);
    const database = drizzle(connection, { schema });
    await migrate(database, MIGRATIONS);
    return database;
};

export const database = (): Promise<Database> => {
    opening ??= openDatabase().catch((error: unknown) => {
        opening = null;
        throw error;
    });
    return opening;
};
