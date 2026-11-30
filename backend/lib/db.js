import fs from 'fs';
import path from 'path';

const DB_PATH = path.resolve(process.cwd(), 'data/db.json');

class DatabaseService {
  constructor() {
    this.data = null;
    this.saveTimeout = null;
  }

  ensureLoaded() {
    if (this.data) return this.data;

    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.data = {
          users: [],
          hostels: [],
          rooms: [],
          students: [],
          applications: [],
          allocations: [],
          leaves: [],
          complaints: [],
          announcements: [],
          visitors: [],
          policies: [],
          auditLogs: [],
          wardens: [],
          appointments: [],
          payments: [],
          compatibilityQuestions: [],
          compatibilityCategories: [],
          studentAssessments: {}
        };
        this.saveSync();
      }
    } catch (err) {
      console.error('Error reading db.json in Next.js:', err);
      this.data = { users: [], hostels: [], rooms: [], students: [] };
    }

    return this.data;
  }

  saveSync() {
    try {
      const dir = path.dirname(DB_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to sync save database:', err);
    }
  }

  save() {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }
    this.saveTimeout = setTimeout(() => {
      this.saveSync();
    }, 150);
  }

  get(collection) {
    this.ensureLoaded();
    if (!this.data[collection]) {
      this.data[collection] = [];
    }
    return this.data[collection];
  }

  set(collection, items) {
    this.ensureLoaded();
    this.data[collection] = items;
    this.save();
    return this.data[collection];
  }

  find(collection, predicate) {
    const list = this.get(collection);
    return list.find(predicate) || null;
  }

  filter(collection, predicate) {
    const list = this.get(collection);
    return list.filter(predicate);
  }

  insert(collection, item) {
    const list = this.get(collection);
    const newItem = {
      id: item.id || `${collection.slice(0, 3)}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...item
    };
    list.unshift(newItem);
    this.save();
    return newItem;
  }

  update(collection, id, updates) {
    const list = this.get(collection);
    const index = list.findIndex(i => i.id === id || (i.regNo && i.regNo === id) || (i.code && i.code === id));
    if (index === -1) return null;

    list[index] = {
      ...list[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return list[index];
  }

  remove(collection, id) {
    const list = this.get(collection);
    const index = list.findIndex(i => i.id === id);
    if (index === -1) return false;

    list.splice(index, 1);
    this.save();
    return true;
  }

  logAudit({ user, action, category, details, ip = '127.0.0.1' }) {
    return this.insert('auditLogs', {
      timestamp: new Date().toISOString(),
      user: user?.name || user?.email || 'System',
      role: user?.role || 'system',
      action,
      category: category || 'General',
      details,
      ip
    });
  }
}

// Global singleton instance across Next.js reloads
const globalForDb = global;
if (!globalForDb.appDb) {
  globalForDb.appDb = new DatabaseService();
}

export const db = globalForDb.appDb;
