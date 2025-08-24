import { createContext, useContext, useReducer, useEffect } from "react";
import type { ReactNode } from "react";
import type {
  AppState,
  AppContextType,
  Collection,
  Request,
  ResponseData,
} from "@/types/app";
import { toast } from "sonner";

// Initial state
const initialState: AppState = {
  collections: [
    {
      id: "1",
      name: "Sample API",
      requests: [
        {
          id: "1",
          name: "Get User Info",
          method: "GET",
          url: "/get",
          headers: [{ id: "1", key: "", value: "", enabled: true }],
          queryParams: [{ id: "1", key: "", value: "", enabled: true }],
          body: { type: "none", content: "" },
        },
        {
          id: "2",
          name: "Create Post",
          method: "POST",
          url: "/post",
          headers: [
            {
              id: "1",
              key: "Content-Type",
              value: "application/json",
              enabled: true,
            },
            { id: "2", key: "", value: "", enabled: true },
          ],
          queryParams: [{ id: "1", key: "", value: "", enabled: true }],
          body: {
            type: "json",
            content:
              '{\n  "title": "Sample Post",\n  "body": "This is a sample post"\n}',
          },
        },
      ],
    },
    {
      id: "2",
      name: "HTTPBin Tests",
      requests: [
        {
          id: "3",
          name: "Test Headers",
          method: "GET",
          url: "/headers",
          headers: [
            {
              id: "1",
              key: "User-Agent",
              value: "REST-Client/1.0",
              enabled: true,
            },
            { id: "2", key: "", value: "", enabled: true },
          ],
          queryParams: [{ id: "1", key: "", value: "", enabled: true }],
          body: { type: "none", content: "" },
        },
      ],
    },
  ],
  currentRequest: null,
  currentResponse: null,
  isLoading: false,
};

// Action types
type AppAction =
  | { type: "SET_COLLECTIONS"; payload: Collection[] }
  | { type: "ADD_COLLECTION"; payload: Collection }
  | {
      type: "UPDATE_COLLECTION";
      payload: { id: string; updates: Partial<Collection> };
    }
  | { type: "DELETE_COLLECTION"; payload: string }
  | { type: "ADD_REQUEST"; payload: { collectionId: string; request: Request } }
  | {
      type: "UPDATE_REQUEST";
      payload: { id: string; updates: Partial<Request> };
    }
  | { type: "DELETE_REQUEST"; payload: string }
  | { type: "SET_CURRENT_REQUEST"; payload: Request | null }
  | { type: "SET_CURRENT_RESPONSE"; payload: ResponseData | null }
  | { type: "SET_IS_LOADING"; payload: boolean };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_COLLECTIONS":
      return { ...state, collections: action.payload };

    case "ADD_COLLECTION":
      return { ...state, collections: [...state.collections, action.payload] };

    case "UPDATE_COLLECTION":
      return {
        ...state,
        collections: state.collections.map((collection) =>
          collection.id === action.payload.id
            ? { ...collection, ...action.payload.updates }
            : collection
        ),
      };

    case "DELETE_COLLECTION":
      return {
        ...state,
        collections: state.collections.filter(
          (collection) => collection.id !== action.payload
        ),
      };

    case "ADD_REQUEST":
      return {
        ...state,
        collections: state.collections.map((collection) =>
          collection.id === action.payload.collectionId
            ? {
                ...collection,
                requests: [...collection.requests, action.payload.request],
              }
            : collection
        ),
      };

    case "UPDATE_REQUEST":
      return {
        ...state,
        collections: state.collections.map((collection) => ({
          ...collection,
          requests: collection.requests.map((request) =>
            request.id === action.payload.id
              ? { ...request, ...action.payload.updates }
              : request
          ),
        })),
      };

    case "DELETE_REQUEST":
      return {
        ...state,
        collections: state.collections.map((collection) => ({
          ...collection,
          requests: collection.requests.filter(
            (request) => request.id !== action.payload
          ),
        })),
      };

    case "SET_CURRENT_REQUEST":
      return { ...state, currentRequest: action.payload };

    case "SET_CURRENT_RESPONSE":
      return { ...state, currentResponse: action.payload };

    case "SET_IS_LOADING":
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}

// Storage utilities
const STORAGE_KEY = "rest-client-data";

function saveToStorage(state: AppState) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        collections: state.collections,
      })
    );
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
}

function loadFromStorage(): Partial<AppState> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      return { collections: data.collections || [] };
    }
  } catch (error) {
    console.error("Failed to load from localStorage:", error);
  }
  return {};
}

// Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedData = loadFromStorage();
    if (storedData.collections) {
      dispatch({ type: "SET_COLLECTIONS", payload: storedData.collections });
    }
  }, []);

  // Save to localStorage when collections change
  useEffect(() => {
    saveToStorage(state);
  }, [state.collections]);

  // Collection actions
  const createCollection = (name: string): Collection => {
    const newCollection: Collection = {
      id: Date.now().toString(),
      name,
      requests: [],
    };
    dispatch({ type: "ADD_COLLECTION", payload: newCollection });
    return newCollection;
  };

  const deleteCollection = (id: string) => {
    dispatch({ type: "DELETE_COLLECTION", payload: id });
  };

  const updateCollection = (id: string, updates: Partial<Collection>) => {
    dispatch({ type: "UPDATE_COLLECTION", payload: { id, updates } });
  };

  // Request actions
  const createRequest = (
    collectionId: string,
    requestData: Omit<Request, "id">
  ) => {
    const newRequest: Request = {
      ...requestData,
      id: Date.now().toString(),
    };
    dispatch({
      type: "ADD_REQUEST",
      payload: { collectionId, request: newRequest },
    });
  };

  const updateRequest = (id: string, updates: Partial<Request>) => {
    dispatch({ type: "UPDATE_REQUEST", payload: { id, updates } });
  };

  const deleteRequest = (id: string) => {
    dispatch({ type: "DELETE_REQUEST", payload: id });
  };

  const setCurrentRequest = (request: Request | null) => {
    dispatch({ type: "SET_CURRENT_REQUEST", payload: request });
  };

  // Response actions
  const setCurrentResponse = (response: ResponseData | null) => {
    dispatch({ type: "SET_CURRENT_RESPONSE", payload: response });
  };

  const setIsLoading = (loading: boolean) => {
    dispatch({ type: "SET_IS_LOADING", payload: loading });
  };

  // API actions
  const sendRequest = async (request: Request) => {
    setIsLoading(true);
    try {
      // Build the URL with query parameters
      const url = new URL(
        request.url.startsWith("http")
          ? request.url
          : `https://httpbin.org${request.url}`
      );

      // Add query parameters
      request.queryParams
        .filter((param) => param.enabled && param.key)
        .forEach((param) => {
          url.searchParams.append(param.key, param.value);
        });

      // Build headers
      const headers: Record<string, string> = {};
      request.headers
        .filter((header) => header.enabled && header.key)
        .forEach((header) => {
          headers[header.key] = header.value;
        });

      // Handle authentication
      if (request.auth && request.auth.type !== "none") {
        switch (request.auth.type) {
          case "bearer":
            if (request.auth.token) {
              headers["Authorization"] = `Bearer ${request.auth.token}`;
            }
            break;
          case "basic":
            if (request.auth.username && request.auth.password) {
              const credentials = btoa(
                `${request.auth.username}:${request.auth.password}`
              );
              headers["Authorization"] = `Basic ${credentials}`;
            }
            break;
          case "api-key":
            if (request.auth.apiKey) {
              if (request.auth.apiKeyLocation === "query") {
                url.searchParams.append("api-key", request.auth.apiKey);
              } else {
                headers["api-key"] = request.auth.apiKey;
              }
            }
            break;
        }
      }

      // Configure request options
      const options: RequestInit = {
        method: request.method,
        headers,
      };

      // Add body for non-GET requests
      if (
        request.method !== "GET" &&
        request.body &&
        request.body.type !== "none"
      ) {
        switch (request.body.type) {
          case "json":
            headers["Content-Type"] = "application/json";
            options.body = request.body.content;
            break;
          case "raw":
            options.body = request.body.content;
            break;
          case "form-data":
            const formData = new FormData();
            request.body.formData?.forEach((pair) => {
              if (pair.enabled && pair.key) {
                formData.append(pair.key, pair.value);
              }
            });
            options.body = formData;
            break;
          case "x-www-form-urlencoded":
            headers["Content-Type"] = "application/x-www-form-urlencoded";
            const params = new URLSearchParams();
            request.body.formData?.forEach((pair) => {
              if (pair.enabled && pair.key) {
                params.append(pair.key, pair.value);
              }
            });
            options.body = params.toString();
            break;
        }
      }

      const startTime = Date.now();
      const response = await fetch(url.toString(), options);
      const endTime = Date.now();

      // Get response headers
      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      // Get response body
      const responseText = await response.text();
      let responseData: any = responseText;

      // Try to parse as JSON
      try {
        responseData = JSON.parse(responseText);
      } catch {
        // Keep as text if not valid JSON
      }

      // Calculate response size
      const size = new Blob([responseText]).size;
      const sizeFormatted =
        size < 1024
          ? `${size} B`
          : size < 1024 * 1024
          ? `${(size / 1024).toFixed(1)} KB`
          : `${(size / (1024 * 1024)).toFixed(1)} MB`;

      const responseInfo: ResponseData = {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
        data: responseData,
        time: endTime - startTime,
        size: sizeFormatted,
      };

      setCurrentResponse(responseInfo);
      toast.success(`Request completed in ${endTime - startTime}ms`);
    } catch (error) {
      console.error("Request failed:", error);

      const errorResponse: ResponseData = {
        status: 0,
        statusText: "Network Error",
        headers: {},
        data: {
          error: error instanceof Error ? error.message : "Unknown error",
        },
        time: 0,
        size: "0 B",
      };

      setCurrentResponse(errorResponse);
      toast.error(
        `Request failed: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const contextValue: AppContextType = {
    ...state,
    createCollection,
    deleteCollection,
    updateCollection,
    createRequest,
    updateRequest,
    deleteRequest,
    setCurrentRequest,
    setCurrentResponse,
    setIsLoading,
    sendRequest,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
}

// Hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
