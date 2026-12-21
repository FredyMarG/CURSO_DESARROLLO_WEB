-- Ejecutar solo en una base de práctica vacía.
CREATE TABLE pedidos (
  id varchar(40) PRIMARY KEY,
  cantidad integer NOT NULL CHECK (cantidad BETWEEN 1 AND 50),
  total integer NOT NULL CHECK (total = cantidad * 3500)
);
