import {sqliteTable,text,integer,index} from 'drizzle-orm/sqlite-core';
export const savedLessons=sqliteTable('saved_lessons',{
 id:text('id').primaryKey(),ownerId:text('owner_id').notNull(),title:text('title').notNull(),mode:text('mode').notNull(),payload:text('payload').notNull(),createdAt:integer('created_at').notNull()
},t=>[index('lessons_owner_created').on(t.ownerId,t.createdAt)]);
