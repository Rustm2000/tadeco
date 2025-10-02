import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './categoryType'
import { authorType } from './authorType'
import { addressType } from './addressType'
import { blockContentType } from './blockContentType'
import { blogType } from './blogType'
import { blogCategoryType } from './blogCategoryType'
import { productType } from './productType'
import { brandType} from './brandType'
import { orderType } from './orderType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType,authorType,addressType,blockContentType,blogType,blogCategoryType,productType,brandType,orderType],
}
