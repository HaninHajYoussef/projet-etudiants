import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/etudiant.dart';
import '../models/departement.dart';

class ApiService {
  // API Gateway — remplacez par l'IP de votre machine
  static const String baseUrl = 'http://10.0.2.2:8080/api';

  Future<List<Departement>> getDepartements() async {
    final response = await http.get(Uri.parse('$baseUrl/departements'));
    if (response.statusCode == 200) {
      final List<dynamic> jsonList = json.decode(response.body);
      return jsonList.map((json) => Departement.fromJson(json)).toList();
    } else {
      throw Exception('Impossible de charger les départements');
    }
  }

  Future<List<Etudiant>> getEtudiants() async {
    final response = await http.get(Uri.parse('$baseUrl/etudiants'));
    if (response.statusCode == 200) {
      final List<dynamic> jsonList = json.decode(response.body);
      return jsonList.map((json) => Etudiant.fromJson(json)).toList();
    } else {
      throw Exception('Impossible de charger les étudiants');
    }
  }

  Future<List<Etudiant>> getEtudiantsByDepartement(String departementNom) async {
    final all = await getEtudiants();
    return all.where((e) => e.departementNom == departementNom).toList();
  }
}
