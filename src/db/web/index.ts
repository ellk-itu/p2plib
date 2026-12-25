import type {
	Bucket,
	Contact,
	ContactIdentifier,
	ContactQuery,
	Conversation,
	ConversationQuery,
	Database,
	Message,
	MessageQuery
} from '../db';
import Dexie, { type EntityTable } from 'dexie';

export class WebDB implements Database {
	version = 1;
	name: string;
	db: Dexie & {
		contacts: EntityTable<Contact, 'id'>;
		conversations: EntityTable<Conversation, 'id'>;
		messages: EntityTable<Message, 'id'>;
		buckets: EntityTable<Bucket, 'id'>;
	};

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
			messages: '&id, conversation, type, from'
		});
	}

	private async getContact(identifier: ContactIdentifier): Promise<Contact | undefined> {
		if (!identifier.id && !identifier.username && !identifier.email)
			throw new Error('indetifier must contain a single field');

		return await this.db.contacts.where(identifier).first();
	}

	private async queryContacts(query: ContactQuery): Promise<Contact[]> {
		return await this.db.contacts
			.where({ displayName: query.displayName })
			.filter((contact) => {
				const createdAt = new Date(contact.createdAt).getTime();
				const from = query.from ? new Date(query.from).getTime() : -Infinity;
				const to = query.to ? new Date(query.to).getTime() : Infinity;
				return createdAt >= from && createdAt <= to;
			})
			.limit(query.limit ?? 10)
			.toArray();
	}

	private async deleteContact(identifier: ContactIdentifier) {
		const contact = await this.getContact(identifier);

		if (!contact) throw new Error('No contact matching identifier');

		return this.db.contacts.delete(contact.id);
	}

	private async addContact(contact: Contact) {
		const localContact = await this.getContact({ id: contact.id });

		if (localContact) throw new Error('Contact with matching id already exists');

		await this.db.contacts.add(contact);
	}

	private async syncContact(contact: Contact): Promise<Contact> {
		await this.db.contacts.put(contact);
		return contact;
	}

	private async getConversation(id: Conversation['id']): Promise<Conversation | undefined> {
		return await this.db.conversations.get(id);
	}

	private async queryConversations(query: ConversationQuery): Promise<Conversation[]> {
		return await this.db.conversations
			.where({ displayName: query.displayName })
			.filter((conversation) => {
				const createdAt = new Date(conversation.createdAt).getTime();
				const from = query.from ? new Date(query.from).getTime() : -Infinity;
				const to = query.to ? new Date(query.to).getTime() : Infinity;
				const dateMatch = createdAt >= from && createdAt <= to;

				let contactsMatch = true;
				if (query.contacts && query.contacts.length > 0) {
					// Check that every contact ID in the query is present in the conversation
					contactsMatch = query.contacts.every((id) => conversation.contacts.includes(id));
				}

				return dateMatch && contactsMatch;
			})
			.limit(query.limit ?? 10)
			.toArray();
	}

	private async deleteConversation(id: Conversation['id']) {
		return this.db.conversations.delete(id);
	}

	private async addConversation(conversation: Conversation) {
		const localConversation = await this.getConversation(conversation.id);

		if (localConversation) throw new Error('Conversation with matching id already exists');

		await this.db.conversations.add(conversation);
	}

	private async syncConversation(conversation: Conversation): Promise<Conversation> {
		await this.db.conversations.put(conversation);
		return conversation;
	}

	private async getMessage(id: Message['id']): Promise<Message | undefined> {
		return await this.db.messages.get(id);
	}

	private async queryMessages(query: MessageQuery): Promise<Message[]> {
		return await this.db.messages
			.where({ conversation: query.conversation, from: query.from, type: query.type })
			.filter((conversation) => {
				const createdAt = new Date(conversation.createdAt).getTime();
				const from = query.from ? new Date(query.from).getTime() : -Infinity;
				const to = query.to ? new Date(query.to).getTime() : Infinity;
				const dateMatch = createdAt >= from && createdAt <= to;

				return dateMatch;
			})
			.limit(query.limit ?? 10)
			.toArray();
	}

	private async deleteMessage(id: Message['id']): Promise<void>;
	private async deleteMessage(ids: Message['id'][]): Promise<void>;
	private async deleteMessage(input: Message['id'] | Message['id'][]) {
		const isArray = input instanceof Array;

		if (isArray) {
			await this.db.messages.bulkDelete(input);
		} else {
			await this.db.messages.delete(input);
		}
	}
	private async addMessage(message: Message) {
		const localMessage = await this.getMessage(message.id);

		if (localMessage) throw new Error('Message with matching id already exists');

		await this.db.messages.add(message);
	}
	private async syncMessage(message: Message): Promise<Message> {
		await this.db.messages.put(message);
		return message;
	}

	private async getBucket(id: Bucket['id']): Promise<Bucket | undefined> {
		return await this.db.buckets.get(id);
	}

	private async setBucket(bucket: Bucket) {
		await this.db.buckets.put(bucket);
	}

	contacts: Database['contacts'] = {
		get: this.getContact.bind(this),
		query: this.queryContacts.bind(this),
		delete: this.deleteContact.bind(this),
		add: this.addContact.bind(this),
		sync: this.syncContact.bind(this)
	};

	conversations: Database['conversations'] = {
		get: this.getConversation.bind(this),
		query: this.queryConversations.bind(this),
		delete: this.deleteConversation.bind(this),
		add: this.addConversation.bind(this),
		sync: this.syncConversation.bind(this)
	};

	messages: Database['messages'] = {
		get: this.getMessage.bind(this),
		query: this.queryMessages.bind(this),
		delete: this.deleteMessage.bind(this),
		add: this.addMessage.bind(this),
		sync: this.syncMessage.bind(this)
	};

	buckets: Database['buckets'] = { get: this.getBucket.bind(this), set: this.setBucket.bind(this) };
}
