import 'fake-indexeddb/auto';
import { type WebDB } from './index';

import { Contact, Message } from '../db';
import { randomUUIDv7 } from 'bun';
import { beforeEach, describe, expect, it } from 'bun:test';

describe('WebDB', () => {
	let db: WebDB = undefined as unknown as WebDB;

	beforeEach(async () => {
		const module = await import('./index');
		db = new module.WebDB(randomUUIDv7());
	});

	describe('Contacts', () => {
		const contact: Contact = {
			id: randomUUIDv7(),
			email: 'test@example.com',
			username: 'testuser',
			displayName: 'Test User',
			createdAt: new Date().toISOString()
		};

		it('should add and get a contact', async () => {
			await db.contacts.add(contact);
			const retrieved = await db.contacts.get({ id: contact.id });

			expect(retrieved).toEqual(contact);
		});

		it('should error when adding duplicate contact', async () => {
			await db.contacts.add(contact);
			expect(db.contacts.add(contact)).rejects.toThrow('Contact with matching id already exists');
		});

		it('should delete contact', async () => {
			await db.contacts.add(contact);

			expect(await db.contacts.get({ id: contact.id })).toEqual(contact);

			await db.contacts.delete({ id: contact.id });

			expect(await db.contacts.get({ id: contact.id })).toBeUndefined();
		});

		it('should filter contacts by displayName and date range', async () => {
			const now = new Date();
			const oldDate = new Date(now.getTime() - 10000);

			await db.contacts.add({
				id: '1',
				email: '1@b.com',
				username: '1',
				displayName: 'Target',
				createdAt: oldDate.toISOString()
			});
			await db.contacts.add({
				id: '2',
				email: '2@b.com',
				username: '2',
				displayName: 'Target',
				createdAt: now.toISOString()
			});
			await db.contacts.add({
				id: '3',
				email: '3@b.com',
				username: '3',
				displayName: 'Other',
				createdAt: now.toISOString()
			});

			const query = {
				displayName: 'Target',
				from: oldDate,
				to: new Date(now.getTime() + 10000),
				limit: 10
			};

			const results = await db.contacts.query(query);
			expect(results).toHaveLength(2);
			expect(results.every((c) => c.displayName === 'Target')).toBe(true);
		});
	});

	describe('Conversations', () => {
		const conversation = {
			id: randomUUIDv7(),
			contacts: [randomUUIDv7()],
			displayName: 'Super Cool Conversation',
			createdAt: new Date().toISOString()
		};

		it('should add and get a conversation', async () => {
			await db.conversations.add(conversation);
			const retrieved = await db.conversations.get(conversation.id);

			expect(retrieved).toEqual(conversation);
		});

		it('should filter conversations by contact IDs', async () => {
			const contactId = 'c1';
			const conv1 = {
				id: randomUUIDv7(),
				contacts: [contactId],
				displayName: 'Conv1',
				createdAt: new Date().toISOString()
			};
			const conv2 = {
				id: randomUUIDv7(),
				contacts: ['c2'],
				displayName: 'Conv2',
				createdAt: new Date().toISOString()
			};

			await db.conversations.add(conv1);
			await db.conversations.add(conv2);

			const query = {
				displayName: 'Conv1',
				contacts: [contactId]
			};

			const results = await db.conversations.query(query);
			expect(results).toHaveLength(1);
			expect(results[0].id).toBe(conv1.id);
		});
	});

	describe('Messages', () => {
		it('should query messages by conversation and type', async () => {
			const msg1: Message = {
				id: randomUUIDv7(),
				conversation: 'conv1',
				type: 'text',
				from: 'user1',
				createdAt: new Date().toISOString(),
				metadata: {},
				message: 'Hello there'
			};
			await db.messages.add(msg1);

			const query = {
				conversation: 'conv1',
				type: 'text'
			};

			const results = await db.messages.query(query);
			expect(results).toHaveLength(1);
		});
	});
});
