import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Plus } from "lucide-react";

interface HeaderPresetsProps {
  onAddHeader: (key: string, value: string) => void;
}

const COMMON_HEADERS = [
  {
    category: "Content Type",
    headers: [
      { key: "Content-Type", value: "application/json", label: "JSON" },
      { key: "Content-Type", value: "application/xml", label: "XML" },
      {
        key: "Content-Type",
        value: "application/x-www-form-urlencoded",
        label: "Form URL Encoded",
      },
      { key: "Content-Type", value: "multipart/form-data", label: "Form Data" },
      { key: "Content-Type", value: "text/plain", label: "Text" },
      { key: "Content-Type", value: "text/html", label: "HTML" },
    ],
  },
  {
    category: "Accept",
    headers: [
      { key: "Accept", value: "application/json", label: "JSON" },
      { key: "Accept", value: "application/xml", label: "XML" },
      { key: "Accept", value: "text/html", label: "HTML" },
      { key: "Accept", value: "text/plain", label: "Text" },
      { key: "Accept", value: "*/*", label: "Any" },
    ],
  },
  {
    category: "Authentication",
    headers: [
      { key: "Authorization", value: "Bearer ", label: "Bearer Token" },
      { key: "Authorization", value: "Basic ", label: "Basic Auth" },
      { key: "X-API-Key", value: "", label: "API Key" },
    ],
  },
  {
    category: "Common",
    headers: [
      { key: "User-Agent", value: "REST-Client/1.0", label: "User Agent" },
      { key: "Cache-Control", value: "no-cache", label: "No Cache" },
      { key: "Cache-Control", value: "max-age=3600", label: "Cache 1 hour" },
      {
        key: "X-Requested-With",
        value: "XMLHttpRequest",
        label: "AJAX Request",
      },
      { key: "Origin", value: "https://example.com", label: "Origin" },
      { key: "Referer", value: "https://example.com", label: "Referer" },
    ],
  },
  {
    category: "CORS",
    headers: [
      {
        key: "Access-Control-Allow-Origin",
        value: "*",
        label: "Allow All Origins",
      },
      {
        key: "Access-Control-Allow-Methods",
        value: "GET, POST, PUT, DELETE",
        label: "Allow Methods",
      },
      {
        key: "Access-Control-Allow-Headers",
        value: "Content-Type, Authorization",
        label: "Allow Headers",
      },
    ],
  },
];

export function HeaderPresets({ onAddHeader }: HeaderPresetsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-1" />
          Add Preset
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end">
        {COMMON_HEADERS.map((category, categoryIndex) => (
          <div key={category.category}>
            <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {category.category}
            </DropdownMenuLabel>
            {category.headers.map((header, headerIndex) => (
              <DropdownMenuItem
                key={`${categoryIndex}-${headerIndex}`}
                onClick={() => onAddHeader(header.key, header.value)}
                className="flex flex-col items-start py-2"
              >
                <div className="font-medium">{header.label}</div>
                <div className="text-xs text-muted-foreground">
                  {header.key}: {header.value || "..."}
                </div>
              </DropdownMenuItem>
            ))}
            {categoryIndex < COMMON_HEADERS.length - 1 && (
              <DropdownMenuSeparator />
            )}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
