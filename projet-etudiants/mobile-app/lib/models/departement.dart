class Departement {
  final int id;
  final String nom;

  Departement({required this.id, required this.nom});

  factory Departement.fromJson(Map<String, dynamic> json) {
    return Departement(
      id: json['id'] ?? 0,
      nom: json['nom'] ?? '',
    );
  }
}
