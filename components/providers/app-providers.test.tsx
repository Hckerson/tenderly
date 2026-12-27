import { render, screen } from "@testing-library/react-native";
import HomeScreen from "@/app/index";
import { AppProviders } from "@/components/providers/app-providers";
import { APP_TEST_IDS } from "@/lib/constants";

const mockGetString = jest.fn<string | undefined, [string]>(() => undefined);

jest.mock("react-native-mmkv", () => ({
    createMMKV: () => ({
        getString: mockGetString,
        set: jest.fn(),
        remove: jest.fn(),
    }),
}));

describe("AppProviders", () => {
    it("mounts around the root route and restores the query cache", async () => {
        await render(
            <AppProviders>
                <HomeScreen />
            </AppProviders>,
        );
        expect(screen.getByTestId(APP_TEST_IDS.root)).toBeOnTheScreen();
        expect(mockGetString).toHaveBeenCalled();
    });
});
