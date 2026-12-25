/**
 * A person to talk to.
 */
export interface Contact {
	/**
	 * Format: uuid
	 * Unique
	 */
	id: string;
	/**
	 * Format: email
	 * Unique
	 */
	email?: string;
	/** Format: date-time */
	createdAt: string;
	/** Unique */
	username: string;
	/** Use username as display name if undefined */
	displayName?: string;
	/** Format: sha256. A hash indicating both the image, and points to a bucket */
	profileImage?: string;
}

/**
 * The room you're talking in
 */
export interface Conversation {
	/**
	 * Format: uuid
	 * Unique
	 */
	id: string;
	contacts: Contact['id'][];
	displayName: string;
	/** Format: date-time */
	createdAt: string;
	/** Format: sha256. A hash indicating both the image, and points to a bucket */
	profileImage?: string;
}

/**
 * The messages sent
 */
export interface Message {
	/**
	 * Format: uuid
	 * Unique
	 */
	id: string;

	type: string;

	metadata: Record<string, unknown>;

	message: string;

	from: Contact['id'];

	conversation: Conversation['id'];
	/** Format: date-time */
	createdAt: string;
}

export interface Bucket {
	id: string;
	type: string;
	data: Blob;
}

/**
 * Those small icons on messages to see that a person has feelings about something
 * but not enough that they want to answer with an actual message
 */
export interface Reaction extends Message {
	type: 'recation';
}

export interface File extends Message {
	type: 'file';
	metadata: Record<string, unknow> & { filetype: string };
}

export interface Image extends Message {
	type: 'image';
	metadata: Record<string, unknow> & { filetype: string };
}

export interface Query {
	/**
	 * How many messages to get
	 * @default 10
	 */
	limit?: number;
	from?: Date;
	/**
	 * The latest date
	 * @default Date.now()
	 */
	to?: Date;
}

export interface ContactQuery extends Query {
	displayName?: Contact['displayName'];
}

export interface ConversationQuery extends Query {
	contacts?: Contact['id'][];
	displayName?: Conversation['displayName'];
}

export interface MessageQuery extends Query {
	conversation?: Conversation['id'];
	type?: Message['type'];
	from?: Message['from'];
}

export interface ContactIdentifier {
	email?: Contact['email'];
	id?: Contact['id'];
	username?: Contact['username'];
}

export interface Database {
	contacts: {
		/**
		 * Gets a contact from the database
		 * @param identifier Only one identifier is needed
		 */
		get(identifier: ContactIdentifier): Promise<Contact | undefined>;

		/**
		 * Gets multiple contacts matching query parameter
		 */
		query(query: ContactQuery): Promise<Contact[]>;

		/**
		 * Deletes a contact from the database
		 * @param identifier Only one identifier is needed
		 */
		delete(identifier: ContactIdentifier): Promise<void>;

		/**
		 * Adds a new contact to the database
		 * @param contact new contact to add
		 */
		add(contact: Contact): Promise<void>;

		/**
		 * Syncs a conctact with the database, updating fields as needed.
		 * @param contact contact to sync with the database
		 * @returns the updated contact
		 */
		sync(contact: Contact): Promise<Contact>;
	};
	conversations: {
		/**
		 * Gets a conversation from the database
		 * @param identifier Only one identifier is needed
		 */
		get(id: Conversation['id']): Promise<Conversation | undefined>;

		/**
		 * Gets multiple conversations matching query parameter
		 */
		query(query: ConversationQuery): Promise<Conversation[]>;

		/**
		 * Delete conversation from database
		 * @param id of the conversation
		 */
		delete(id: Conversation['id']): Promise<void>;

		/**
		 * Adds a new conversation to the database
		 * @param conversation new conversation to add
		 */
		add(conversation: Conversation): Promise<void>;

		/**
		 * Syncs a conctact with the database, updating fields as needed.
		 * Also updates related buckets if needed.
		 * @param conversation conversation to sync with the database
		 * @returns the synced conversation
		 */
		sync(conversation: Conversation): Promise<Conversation>;
	};
	messages: {
		/**
		 * Gets messages from the database
		 * @param identifier Only one identifier is needed
		 * @param queryOptions Options to query after
		 */
		get(identifier: MessageIdentifier): Promise<Message | undefined>;

		/**
		 * Gets multiple messages matching query parameter
		 */
		query(query: MessageQuery): Promise<Message[]>;

		/**
		 * Delete conversation from database
		 * @param id of the message
		 */
		delete(id: Message['id']): Promise<void>;
		/**@param ids of the messages */
		delete(ids: Message['id'][]): Promise<void>;

		/**
		 * Adds a new message to the database
		 * @param message new message to add
		 */
		add(message: Message): Promise<void>;

		/**
		 * Syncs a message with the database, updating fields as needed.
		 * Also updates related buckets if needed.
		 * @param message message to sync with the database
		 * @returns updated message
		 */
		sync(message: Message): Promise<Message>;
	};
	buckets: {
		get(id: Bucket['id']): Promise<Bucket | undefined>;
		set(bucket: Bucket): Promise<void>;
	};
}
