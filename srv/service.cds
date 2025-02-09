using {
  my.bookshop as my
} from '../db/schema.cds';

service BookshopService {
  entity Books as projection on my.Books;
  entity Authors as projection on my.Authors;
  entity Orders as projection on my.Orders;
}
