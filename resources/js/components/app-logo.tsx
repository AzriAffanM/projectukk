import { Building2 } from "lucide-react";

export default function AppLogo() {
    return (
        <>
            <div className="bg-blue-600 text-white flex aspect-square size-8 items-center justify-center rounded-md">
                <Building2 className="size-5" />
            </div>

            <div className="ml-2 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-none font-semibold">
                    Pengaduan Sarana
                </span>
                <span className="text-xs text-muted-foreground">
                    Sekolah
                </span>
            </div>
        </>
    );
}