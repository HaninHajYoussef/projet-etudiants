import 'package:flutter/material.dart';
import '../models/etudiant.dart';
import '../models/departement.dart';
import '../services/api_service.dart';
import '../widgets/etudiant_card.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final ApiService _apiService = ApiService();

  List<Departement> _departements = [];
  List<Etudiant> _etudiants = [];
  Departement? _selectedDept;
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadDepartements();
  }

  Future<void> _loadDepartements() async {
    try {
      final depts = await _apiService.getDepartements();
      setState(() {
        _departements = depts;
        _loading = false;
      });
      await _loadEtudiants();
    } catch (e) {
      setState(() {
        _error = e.toString();
        _loading = false;
      });
    }
  }

  Future<void> _loadEtudiants() async {
    setState(() => _loading = true);
    try {
      List<Etudiant> etudiants;
      if (_selectedDept == null) {
        etudiants = await _apiService.getEtudiants();
      } else {
        etudiants = await _apiService.getEtudiantsByDepartement(_selectedDept!.nom);
      }
      setState(() {
        _etudiants = etudiants;
        _loading = false;
        _error = null;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('🎓 Gestion des Étudiants', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
        actions: [
          IconButton(icon: const Icon(Icons.refresh), onPressed: _loadEtudiants),
        ],
      ),
      body: Column(
        children: [
          // Filtre département
          Container(
            padding: const EdgeInsets.all(12),
            color: Colors.indigo.shade50,
            child: Row(
              children: [
                const Icon(Icons.filter_list, color: Colors.indigo),
                const SizedBox(width: 8),
                Expanded(
                  child: DropdownButton<Departement?>(
                    isExpanded: true,
                    value: _selectedDept,
                    hint: const Text('Tous les départements'),
                    items: [
                      const DropdownMenuItem<Departement?>(
                        value: null,
                        child: Text('Tous les départements'),
                      ),
                      ..._departements.map((d) => DropdownMenuItem<Departement?>(
                        value: d,
                        child: Text(d.nom),
                      )),
                    ],
                    onChanged: (dept) {
                      setState(() => _selectedDept = dept);
                      _loadEtudiants();
                    },
                  ),
                ),
              ],
            ),
          ),

          // Compteur
          if (!_loading && _error == null)
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              child: Row(
                children: [
                  const Icon(Icons.people, color: Colors.indigo, size: 16),
                  const SizedBox(width: 6),
                  Text(
                    '${_etudiants.length} étudiant(s)',
                    style: const TextStyle(color: Colors.indigo, fontWeight: FontWeight.w600),
                  ),
                ],
              ),
            ),

          // Contenu
          Expanded(
            child: _loading
                ? const Center(child: CircularProgressIndicator())
                : _error != null
                    ? Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(Icons.error, color: Colors.red, size: 50),
                            const SizedBox(height: 12),
                            Text('Erreur : $_error', textAlign: TextAlign.center),
                            const SizedBox(height: 12),
                            ElevatedButton(onPressed: _loadEtudiants, child: const Text('Réessayer')),
                          ],
                        ),
                      )
                    : _etudiants.isEmpty
                        ? const Center(child: Text('Aucun étudiant dans ce département.'))
                        : ListView.builder(
                            itemCount: _etudiants.length,
                            itemBuilder: (_, i) => EtudiantCard(etudiant: _etudiants[i]),
                          ),
          ),
        ],
      ),
    );
  }
}
