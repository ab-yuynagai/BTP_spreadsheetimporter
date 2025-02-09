using BookshopService as service from '../srv/service';

// Books Annotations
annotate service.Books with @(
    UI.HeaderInfo : {
        TypeName : 'Book',
        TypeNamePlural : 'Books',
        Title : { Value : title },
        Description : { Value : description }
    },
    UI.LineItem : [
        { Value : ID },
        { Value : title },
        { Value : author.name, Label: 'Author' },
        { Value : price },
        { Value : stock }
    ],
    UI.SelectionFields : [
        ID,
        title,
        price,
        author_ID,
        stock
    ],
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneralInfo'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Administrative Data',
            Target : '@UI.FieldGroup#Admin'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Orders',
            Target : 'orders/@UI.LineItem'
        }
    ],
    UI.FieldGroup #GeneralInfo : {
        Data : [
            { Value : title },
            { Value : description },
            { Value : author_ID },
            { Value : price },
            { Value : stock },
            { Value : image }
        ]
    },
    UI.FieldGroup #Admin : {
        Data : [
            { Value : createdAt },
            { Value : createdBy },
            { Value : modifiedAt },
            { Value : modifiedBy }
        ]
    }
);

// Authors Annotations
annotate service.Authors with @(
    UI.HeaderInfo : {
        TypeName : 'Author',
        TypeNamePlural : 'Authors',
        Title : { Value : name },
        Description : { Value : biography }
    },
    UI.LineItem : [
        { Value : ID },
        { Value : name },
        { Value : createdAt }
    ],
    UI.SelectionFields : [
        ID,
        name
    ],
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneralInfo'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Books',
            Target : 'books/@UI.LineItem'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Administrative Data',
            Target : '@UI.FieldGroup#Admin'
        }
    ],
    UI.FieldGroup #GeneralInfo : {
        Data : [
            { Value : name },
            { Value : biography }
        ]
    },
    UI.FieldGroup #Admin : {
        Data : [
            { Value : createdAt },
            { Value : createdBy },
            { Value : modifiedAt },
            { Value : modifiedBy }
        ]
    }
);

// Orders Annotations
annotate service.Orders with @(
    UI.HeaderInfo : {
        TypeName : 'Order',
        TypeNamePlural : 'Orders',
        Title : { Value : ID },
        Description : { Value : customerName }
    },
    UI.LineItem : [
        { Value : ID },
        { Value : book.title, Label: 'Book' },
        { Value : quantity },
        { Value : customerName },
        { Value : customerEmail }
    ],
    UI.SelectionFields : [
        ID,
        book_ID,
        customerName,
        status
    ],
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneralInfo'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Administrative Data',
            Target : '@UI.FieldGroup#Admin'
        }
    ],
    UI.FieldGroup #GeneralInfo : {
        Data : [
            { Value : book_ID },
            { Value : quantity },
            { Value : customerName },
            { Value : customerEmail },
            { Value : status }
        ]
    },
    UI.FieldGroup #Admin : {
        Data : [
            { Value : createdAt },
            { Value : createdBy },
            { Value : modifiedAt },
            { Value : modifiedBy }
        ]
    }
);

// Status value help for Orders
annotate service.Orders with {
    status @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'Orders',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterOut',
                    LocalDataProperty : status,
                    ValueListProperty : 'status'
                }
            ]
        }
    );
}

// Books title annotations
annotate service.Books with {
    ID          @title: 'Book ID';
    title       @title: 'Book Title';
    description @title: 'Description';
    price       @title: 'Price';
    stock       @title: 'Stock';
    image       @title: 'Image URL';
    author      @Common.Label: 'Author';
    orders      @Common.Label: 'Orders';
};

// Authors title annotations
annotate service.Authors with {
    ID          @title: 'Author ID';
    name        @title: 'Author Name';
    biography   @title: 'Biography';
    books       @Common.Label: 'Books';
};

// Orders title annotations
annotate service.Orders with {
    ID            @title: 'Order ID';
    book          @Common.Label: 'Book';
    quantity      @title: 'Quantity';
    customerName  @title: 'Customer Name';
    customerEmail @title: 'Customer Email';
    status        @title: 'Status';
}; 