class Etudiant {
  final int id;
  final String cin;
  final String nom;
  final String dateNaissance;
  final String email;
  final int age;
  final String departementNom;

  Etudiant({
    required this.id,
    required this.cin,
    required this.nom,
    required this.dateNaissance,
    required this.email,
    required this.age,
    required this.departementNom,
  });

  factory Etudiant.fromJson(Map<String, dynamic> json) {
    return Etudiant(
      id: json['id'] ?? 0,
      cin: json['cin'] ?? '',
      nom: json['nom'] ?? '',
      dateNaissance: json['dateNaissance'] ?? '',
      email: json['email'] ?? '',
      age: json['age'] ?? 0,
      departementNom: json['departementNom'] ?? '',
    );
  }
}
