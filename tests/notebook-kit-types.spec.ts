import { describe, expect, it } from "vitest";
import { observable2vscode, vscode2observable } from "../src/notebook-kit/common/types";

describe("Notebook Kit language mappings", () => {
    it("round-trips TSX cells through the TypeScript React editor language", () => {
        expect(observable2vscode.tsx).toBe("typescriptreact");
        expect(vscode2observable.typescriptreact).toBe("tsx");
    });
});
