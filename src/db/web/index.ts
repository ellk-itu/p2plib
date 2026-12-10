import Dexie, { type EntityTable } from 'dexie';
import type { Bucket, Contact, Conversation, Database, Message } from '../db';

export class WebDB implements Database {
	version = 1;
	name: string;
	db: Dexie;

	constructor(name: string) {
		this.name = name + 'database';
		this.db = new Dexie(this.name) as Dexie & {
			contacts: EntityTable<Contact, 'id'>;
			conversations: EntityTable<Conversation, 'id'>;
			messages: EntityTable<Message, 'id'>;
			buckets: EntityTable<Bucket, 'id'>;
		};

		this.db.version(this.version).stores({
			contacts: '&id, &email, &username, displayName',
      conversations: '&id, contacts, displayName',
			messages: '&id, conversation'
		});
	}

	private async getContact() {}
	private async queryContacts() {}
	private async deleteContact() {}
	private async addContact() {}
  private async syncContact() { }
	
	private async getConversation() {}
	private async queryConversations() {}
	private async deleteConversation() {}
	private async addConversation() {}
  private async syncConversation() { }
	
	private async getMessage() {}
	private async queryMessages() {}
	private async deleteMessage() {}
	private async addMessage() {}
	private async syncMessage() {}

	contacts = {
    get: this.getContact,
    query: this.queryContacts,
    delete: this.deleteContact,
    add: this.addContact,
    sync: this.syncContact,
  };

  conversations = {
     get: this.getConversation,
     query: this.queryConversations,
     delete: this.deleteConversation,
     add: this.addConversation,
     sync: this.syncConversation,
  };

  messages = {
     get: this.getMessage,
     query: this.queryMessages,
     delete: this.deleteMessage,
     add: this.addMessage,
     sync: this.syncMessage,
	};
}
