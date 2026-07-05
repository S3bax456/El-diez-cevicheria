export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "platos-frios",
    nombre: "Platos Fríos",
    items: [
      {
        nombre: "Leche de Tigre",
        descripcion: "",
        precio: "S/.20",
        imagen: ""
      },
      {
        nombre: "Leche de Pantera",
        descripcion: "",
        precio: "S/.25",
        imagen: ""
      },
      {
        nombre: "Ceviche Mixto Mariscos",
        descripcion: "",
        precio: "S/.37",
        imagen: ""
      },
      {
        nombre: "Ceviche Carretillero",
        descripcion: "",
        precio: "S/.32",
        imagen: ""
      },
      {
        nombre: "Ceviche Clásico",
        descripcion: "Conchas negras + pescado",
        precio: "S/.40",
        imagen: ""
      },
      {
        nombre: "Ceviche de Conchas Negras",
        descripcion: "",
        precio: "S/.45",
        imagen: ""
      },
      {
        nombre: "Causa de Pescado",
        descripcion: "",
        precio: "S/.22",
        imagen: ""
      },
      {
        nombre: "Causa Acevichada",
        descripcion: "",
        precio: "S/.30",
        imagen: ""
      },
      {
        nombre: "Causa de Pulpa de Cangrejo",
        descripcion: "",
        precio: "S/.25",
        imagen: ""
      },
      {
        nombre: "Choritos a la Chalaca",
        descripcion: "",
        precio: "S/.20",
        imagen: ""
      },
      {
        nombre: "Conchas a la Parmesana",
        descripcion: "1/2 docena",
        precio: "S/.32",
        imagen: ""
      }
    ]
  },
  {
    id: "sopas",
    nombre: "Sopas",
    items: [
      {
        nombre: "Chupe de Langostinos",
        descripcion: "",
        precio: "S/.30",
        imagen: ""
      },
      {
        nombre: "Chupe de Pescado",
        descripcion: "",
        precio: "S/.25",
        imagen: ""
      },
      {
        nombre: "Chilcano",
        descripcion: "",
        precio: "S/.15",
        imagen: ""
      }
    ]
  },
  {
    id: "piqueos-marinos",
    nombre: "Piqueos Marinos",
    items: [
      {
        nombre: "Dúo Goleador",
        descripcion: "Ceviche de pescado + Chaufa de mariscos o Arroz con mariscos",
        precio: "S/.32",
        imagen: ""
      },
      {
        nombre: "Dúo Chaufa de Pescado",
        descripcion: "Ceviche + Chaufa de pescado",
        precio: "S/.35",
        imagen: ""
      },
      {
        nombre: "Dúo Afrodisiaco",
        descripcion: "Conchas negras + Chaufa de mariscos, Pescado o Arroz con mariscos",
        precio: "S/.38",
        imagen: ""
      },
      {
        nombre: "Tríos de la Casa",
        descripcion: "Ceviche + Chicharrón de pota + Chaufa de mariscos, Pescado o Arroz con mariscos",
        precio: "S/.38",
        imagen: ""
      },
      {
        nombre: "Trío Achorado (Opción 1)",
        descripcion: "Ceviche de conchas negras + Chicharrón de pota + Chaufa de mariscos",
        precio: "S/.43",
        imagen: ""
      },
      {
        nombre: "Trío Achorado (Opción 2)",
        descripcion: "Ceviche pescado + Causa de pescado + Arroz con mariscos",
        precio: "S/.43",
        imagen: ""
      }
    ]
  },
  {
    id: "chaufas-y-arroces",
    nombre: "Chaufas y Arroces",
    items: [
      {
        nombre: "Chaufa de Langostinos",
        descripcion: "",
        precio: "S/.28",
        imagen: ""
      },
      {
        nombre: "Chaufa de Mariscos",
        descripcion: "",
        precio: "S/.32",
        imagen: ""
      },
      {
        nombre: "Chaufa de Pescado",
        descripcion: "",
        precio: "S/.27",
        imagen: ""
      },
      {
        nombre: "Arroz con Mariscos",
        descripcion: "",
        precio: "S/.35",
        imagen: ""
      },
      {
        nombre: "Arroz con Conchas Negras",
        descripcion: "",
        precio: "S/.44",
        imagen: ""
      },
      {
        nombre: "Arroz con Langostinos",
        descripcion: "",
        precio: "S/.32",
        imagen: ""
      }
    ]
  },
  {
    id: "sudados-y-parihuelas",
    nombre: "Sudados y Parihuelas de Pescado Entero",
    items: [
      {
        nombre: "Sudado de Doncella",
        descripcion: "",
        precio: "S/.30",
        imagen: ""
      },
      {
        nombre: "Sudado de Cabrilla",
        descripcion: "",
        precio: "S/.35",
        imagen: ""
      },
      {
        nombre: "Sudado de Tramboyo",
        descripcion: "",
        precio: "S/.40",
        imagen: ""
      },
      {
        nombre: "Parihuela de Doncella",
        descripcion: "",
        precio: "S/.35",
        imagen: ""
      },
      {
        nombre: "Parihuela de Cabrilla",
        descripcion: "",
        precio: "S/.40",
        imagen: ""
      },
      {
        nombre: "Parihuela de Tramboyo",
        descripcion: "",
        precio: "S/.45",
        imagen: ""
      }
    ]
  }
];
