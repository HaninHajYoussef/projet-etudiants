import 'package:flutter/material.dart';
import '../models/etudiant.dart';

class EtudiantCard extends StatelessWidget {
  final Etudiant etudiant;
  const EtudiantCard({super.key, required this.etudiant});

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 3,
      margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: ListTile(
        contentPadding: const EdgeInsets.all(14),
        leading: CircleAvatar(
          backgroundColor: Colors.indigo,
          child: Text(etudiant.nom.isNotEmpty ? etudiant.nom[0].toUpperCase() : '?',
              style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
        ),
        title: Text(etudiant.nom, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('CIN: ${etudiant.cin}', style: const TextStyle(color: Colors.grey)),
            Text('Né(e): ${etudiant.dateNaissance}', style: const TextStyle(color: Colors.grey)),
            if (etudiant.departementNom.isNotEmpty)
              Text('Dépt: ${etudiant.departementNom}', style: const TextStyle(color: Colors.indigo)),
          ],
        ),
      ),
    );
  }
}
