export const data = {
  Client: [
    {
      ClientId: 1,
      Name: "Pedro",
      LastName: "Pérez",
      Identification: "12345612",
    },
    {
      ClientId: 2,
      Name: "Juan",
      LastName: "Sanchez",
      Identification: "99888773",
    },
    {
      ClientId: 3,
      Name: "María",
      LastName: "Torres",
      Identification: "20014032",
    },
    {
      ClientId: 4,
      Name: "Marcos",
      LastName: "Vargas",
      Identification: "85274196",
    },
    {
      ClientId: 5,
      Name: "Juanita",
      LastName: "Lopez",
      Identification: "74165432",
    },
  ],
  Product: [
    { ProductId: 1, Name: "Televisor", Reference: "100-342" },
    { ProductId: 2, Name: "Nevera", Reference: "100-343" },
    { ProductId: 3, Name: "Microondas", Reference: "100-344" },
  ],
  Orders: [
    { OrderId: 1, ClientId: 1, ProductId: 1, Quantity: 10, Total: 15000000 },
    { OrderId: 2, ClientId: 2, ProductId: 1, Quantity: 2, Total: 3000000 },
    { OrderId: 3, ClientId: 2, ProductId: 3, Quantity: 5, Total: 2500000 },
    { OrderId: 4, ClientId: 3, ProductId: 1, Quantity: 6, Total: 9000000 },
    { OrderId: 5, ClientId: 3, ProductId: 2, Quantity: 5, Total: 15000000 },
  ],
};
