export interface Request {
  id: string;
  name: string;
  method: string;
  url: string;
  headers: KeyValuePair[];
  queryParams: KeyValuePair[];
  body?: RequestBody;
  auth?: AuthConfig;
}

export interface Collection {
  id: string;
  name: string;
  requests: Request[];
}

export interface KeyValuePair {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface RequestBody {
  type: "none" | "json" | "form-data" | "x-www-form-urlencoded" | "raw";
  content: string;
  formData?: KeyValuePair[];
}

export interface AuthConfig {
  type: "none" | "bearer" | "basic" | "api-key";
  token?: string;
  username?: string;
  password?: string;
  apiKey?: string;
  apiKeyLocation?: "header" | "query";
}

export interface ResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: any;
  time: number;
  size: string;
}

export interface AppState {
  collections: Collection[];
  currentRequest: Request | null;
  currentResponse: ResponseData | null;
  isLoading: boolean;
}

export interface AppContextType extends AppState {
  // Collection actions
  createCollection: (name: string) => Collection;
  deleteCollection: (id: string) => void;
  updateCollection: (id: string, updates: Partial<Collection>) => void;
  
  // Request actions
  createRequest: (collectionId: string, request: Omit<Request, "id">) => void;
  updateRequest: (id: string, updates: Partial<Request>) => void;
  deleteRequest: (id: string) => void;
  setCurrentRequest: (request: Request | null) => void;
  
  // Response actions
  setCurrentResponse: (response: ResponseData | null) => void;
  setIsLoading: (loading: boolean) => void;
  
  // API actions
  sendRequest: (request: Request) => Promise<void>;
}
