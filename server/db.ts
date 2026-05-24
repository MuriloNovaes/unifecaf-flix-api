import { eq, like, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, filmes } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Filmes queries
export async function getAllFilmes() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get filmes: database not available");
    return [];
  }
  try {
    return await db.select().from(filmes);
  } catch (error) {
    console.error("[Database] Failed to get all filmes:", error);
    throw error;
  }
}

export async function getFilmeById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get filme: database not available");
    return undefined;
  }
  try {
    const result = await db.select().from(filmes).where(eq(filmes.id, id)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get filme by id:", error);
    throw error;
  }
}

export async function searchFilmes(termo: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot search filmes: database not available");
    return [];
  }
  try {
    const searchTerm = `%${termo}%`;
    return await db
      .select()
      .from(filmes)
      .where(
        or(
          like(filmes.titulo, searchTerm),
          like(filmes.sinopse, searchTerm)
        )
      );
  } catch (error) {
    console.error("[Database] Failed to search filmes:", error);
    throw error;
  }
}
