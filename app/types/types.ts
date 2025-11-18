// src/types.ts

// Type for a single column in the schema
export interface DbColumn {
	name: string;
	type: string;
	nullable: boolean;
	primary_key: boolean;
	default: string | null;
	uuid: string;
}

// Type for a single row of data (generic)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DbRow = Record<string, any> & { uuid: string };

// src/types/types.ts

// --- Assumed existing types ---
// (You should already have these from the previous setup)

export interface DbColumn {
	name: string;
	type: string;
	nullable: boolean;
	primary_key: boolean;
	default: string | null;
	uuid: string;
}



export interface DbTable {
	name: string;
	columns: DbColumn[];
	uuid: string;
	rows: DbRow[];
}

export interface DataPreview {
	rows: Record<string, string | number | boolean>[];
	columns: string[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ChartJson = Record<string, any>;

// --- NEW CORRECTED TYPES ---

/**
 * Defines the structure of the nested "metadata" object
 * in the new AI response.
 */
export interface TalkToDataMetadata {
	sql_query: string;
	sql_type: string;
	tables: DbTable[];
	is_graphic: boolean;
	preview: DataPreview | null;
	chart_json: ChartJson | null;
}

/**
 * Defines the complete API response from the backend.
 * This is the new top-level object.
 */
export interface TalkToDataResponse {
	role: 'assistant';
	content: string; // The text content, e.g., "Here is the data you requested."
	metadata: TalkToDataMetadata | null; // The nested object with all data
	conversation_id: string;
}
