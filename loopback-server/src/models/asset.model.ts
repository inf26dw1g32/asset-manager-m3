import {Entity, model, property, belongsTo} from '@loopback/repository';
import {User} from './user.model';

@model()
export class Asset extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  assetId?: number;

  @property({
    type: 'string',
    required: true,
  })
  category: string;

  @property({
    type: 'string',
    required: true,
  })
  brand: string;

  @property({
    type: 'string',
    required: true,
  })
  serialNumber: string;

  @property({
    type: 'boolean',
    default: false,
  })
  status?: boolean;
  @property({
    type: 'number',
  })
  supplierId?: number;

  @belongsTo(() => User)
  userId: number | undefined;

  constructor(data?: Partial<Asset>) {
    super(data);
  }
}

export interface AssetRelations {
  // describe navigational properties here
}

export type AssetWithRelations = Asset & AssetRelations;
