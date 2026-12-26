import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
  User,
  Asset,
} from '../models';
import {UserRepository} from '../repositories';

export class UserAssetController {
  constructor(
    @repository(UserRepository) protected userRepository: UserRepository,
  ) { }

  @get('/users/{id}/assets', {
    responses: {
      '200': {
        description: 'Array of User has many Asset',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Asset)},
          },
        },
      },
    },
  })
  async find(
    @param.path.number('id') id: number,
    @param.query.object('filter') filter?: Filter<Asset>,
  ): Promise<Asset[]> {
    return this.userRepository.assets(id).find(filter);
  }

  @post('/users/{id}/assets', {
    responses: {
      '200': {
        description: 'User model instance',
        content: {'application/json': {schema: getModelSchemaRef(Asset)}},
      },
    },
  })
  async create(
    @param.path.number('id') id: typeof User.prototype.userId,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Asset, {
            title: 'NewAssetInUser',
            exclude: ['assetId'],
            optional: ['userId']
          }),
        },
      },
    }) asset: Omit<Asset, 'assetId'>,
  ): Promise<Asset> {
    return this.userRepository.assets(id).create(asset);
  }

  @patch('/users/{id}/assets', {
    responses: {
      '200': {
        description: 'User.Asset PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Asset, {partial: true}),
        },
      },
    })
    asset: Partial<Asset>,
    @param.query.object('where', getWhereSchemaFor(Asset)) where?: Where<Asset>,
  ): Promise<Count> {
    return this.userRepository.assets(id).patch(asset, where);
  }

  @del('/users/{id}/assets', {
    responses: {
      '200': {
        description: 'User.Asset DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.number('id') id: number,
    @param.query.object('where', getWhereSchemaFor(Asset)) where?: Where<Asset>,
  ): Promise<Count> {
    return this.userRepository.assets(id).delete(where);
  }
}
