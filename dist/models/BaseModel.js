"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseModel = void 0;
class BaseModel {
    constructor() {
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
    get id() {
        return this._id;
    }
    updateTimestamp() {
        this.updatedAt = new Date();
    }
}
exports.BaseModel = BaseModel;
