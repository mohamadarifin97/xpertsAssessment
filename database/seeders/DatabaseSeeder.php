<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@admin.com',
            'password' => bcrypt('password'),
        ]);

        Company::factory()->count(2)->create()->each(function (Company $company) {
            Employee::factory()->count(20)->create([
                'company_id' => $company->id,
            ]);
        });
    }
}
