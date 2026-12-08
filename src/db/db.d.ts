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

export interface Conversation {
  id: string;
}

export interface Database {
  contact: {
    /**
     * Gets a contact from the database
     * @param identifier Only one identifier is needed
     */
    get(identifier: {
      email?: Contact["email"];
      id?: Contact["id"];
      username?: Contact["username"];
    }): Promise<Contact>;

    /**
     * Deletes a contact from the database
     * @param identifier Only one identifier is needed
     */
    delete(identifier: {
      email?: Contact["email"];
      id?: Contact["id"];
      username?: Contact["username"];
    }): Promise<true>;

    /**
     * Adds a new contact to the database
     * @param contact new contact to add
     */
    add(contact: Contact): Promise<true>;

    /**
     * Syncs a conctact with the database, updating fields as needed.
     * Also updates related buckets if needed.
     * @param contact contact to sync with the database
     */
    sync(contact: Contact): Promise<true>;
  };
  conversations: {
    /**
     * Gets a contact from the database
     * @param identifier Only one identifier is needed
     */
    get(identifier: { id?: Contact["id"] }): Promise<Contact>;

    /**
     * Deletes a contact from the database
     * @param identifier Only one identifier is needed
     */
    delete(identifier: {
      email?: Contact["email"];
      id?: Contact["id"];
      username?: Contact["username"];
    }): Promise<true>;

    /**
     * Adds a new contact to the database
     * @param contact new contact to add
     */
    add(contact: Contact): Promise<true>;

    /**
     * Syncs a conctact with the database, updating fields as needed.
     * Also updates related buckets if needed.
     * @param contact contact to sync with the database
     */
    sync(contact: Contact): Promise<true>;
  };
  messages;
}
