export const MIGRATIONS = {
    journal: {
        entries: [
            {
                idx: 0,
                when: 1798410649979,
                tag: "0000_quiet_smiling_tiger",
                breakpoints: true,
            },
        ],
    },
    migrations: {
        m0000: "CREATE TABLE `pregnancies` (\n\t`id` text PRIMARY KEY NOT NULL,\n\t`lmp` text,\n\t`due_date` text NOT NULL,\n\t`dating_source` text NOT NULL,\n\t`scan_date` text,\n\t`gestational_days_at_scan` integer,\n\t`babies` integer DEFAULT 1 NOT NULL,\n\t`created_at` text NOT NULL,\n\t`ended_at` text\n);\n",
    },
};
