export interface UsuarioModel {
  id?: number;
  username: string;
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  roles?: string[];

}
