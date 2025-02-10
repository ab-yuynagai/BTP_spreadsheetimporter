using {
  managed,
  cuid
} from '@sap/cds/common';

namespace my.bookshop;

@odata.draft.enabled
entity Books: cuid, managed {
  key ID : Integer;
  title  : String(100);
  description : String(1000);
  price : Decimal(9,2);
  stock : Integer;
  image : String;
  author : Association to Authors;
  orders : Association to many Orders on orders.book = $self;
}

entity Authors: cuid, managed {
  key ID : Integer;
  name : String(100);
  biography : String(1000);
  books : Association to many Books on books.author = $self;
}

entity Orders: cuid, managed {
  key ID : Integer;
  book : Association to Books;
  quantity : Integer;
  customerName : String(100);
  customerEmail : String(100);
  status : String(20) enum {
    new = 'N';
    in_process = 'P';
    delivered = 'D';
    cancelled = 'C';
  } default 'N';
} 