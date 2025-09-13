export abstract class BaseModel {
  protected _id?: string;
  protected createdAt: Date;
  protected updatedAt: Date;

  constructor() {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  get id(): string | undefined {
    return this._id;
  }

  abstract validate(): boolean;
  abstract toJSON(): object;

  protected updateTimestamp(): void {
    this.updatedAt = new Date();
  }
}
