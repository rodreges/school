<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\PermissionRegistrar;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // create permissions
        Permission::create(['name' => 'manage_users']);
        Permission::create(['name' => 'manage_students']);
        Permission::create(['name' => 'view_students']);
        Permission::create(['name' => 'manage_teachers']);
        Permission::create(['name' => 'view_teachers']);
        Permission::create(['name' => 'manage_classes']);
        Permission::create(['name' => 'view_classes']);
        Permission::create(['name' => 'manage_grades']);
        Permission::create(['name' => 'view_grades']);
        Permission::create(['name' => 'manage_finances']);
        Permission::create(['name' => 'manage_transport']);
        Permission::create(['name' => 'view_transport']);

        // create roles and assign existing permissions
        $roleAdmin = Role::create(['name' => 'directeur']);
        // gets all permissions via Gate::before rule in AuthServiceProvider or assigned directly
        $roleAdmin->givePermissionTo(Permission::all());

        $roleTeacher = Role::create(['name' => 'enseignant']);
        $roleTeacher->givePermissionTo(['view_students', 'view_classes', 'manage_grades', 'view_grades']);

        $roleAccountant = Role::create(['name' => 'comptable']);
        $roleAccountant->givePermissionTo(['manage_finances', 'view_students']);

        // create demo users
        $admin = User::firstOrCreate([
            'email' => 'directeur@ecole.ma',
        ], [
            'name' => 'Directeur Principal',
            'password' => Hash::make('admin123'),
        ]);
        $admin->assignRole($roleAdmin);

        $teacher = User::firstOrCreate([
            'email' => 'enseignant@ecole.ma',
        ], [
            'name' => 'Professeur Ahmed',
            'password' => Hash::make('prof123'),
        ]);
        $teacher->assignRole($roleTeacher);

        $accountant = User::firstOrCreate([
            'email' => 'comptable@ecole.ma',
        ], [
            'name' => 'Mme Comptable',
            'password' => Hash::make('compta123'),
        ]);
        $accountant->assignRole($roleAccountant);
    }
}
