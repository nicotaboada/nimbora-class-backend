import { ObjectType, Field } from '@nestjs/graphql';
import { Student } from './student.entity';
import { PaginationMeta } from '../../common/entities/pagination-meta.entity';

@ObjectType()
export class PaginatedStudents {
  @Field(() => [Student], { description: 'Lista de estudiantes' })
  data: Student[];

  @Field(() => PaginationMeta, { description: 'Metadata de paginación' })
  meta: PaginationMeta;
}



