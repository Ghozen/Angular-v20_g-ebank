// models/user.model.ts
export interface UserDTO {
    firstName: string;
    lastName: string;
    email: string;
    adresse: string;
    login: string;
    password?: string; // Nécessaire pour la création
    telephone: string;
    photoURL?: string;
    typePieceIdentite: string;
    numeroPieceIdentite: string;
}
