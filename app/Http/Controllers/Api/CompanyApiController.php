<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\JsonResponse;

class CompanyApiController extends Controller
{
    public function show(Company $company): JsonResponse
    {
        $company->load('employees');

        return response()->json([
            'data' => [
                'id' => $company->id,
                'name' => $company->name,
                'email' => $company->email,
                'logo' => $company->logo ? asset('storage/' . $company->logo) : null,
                'website' => $company->website,
                'employee_count' => $company->employees->count(),
                'employees' => $company->employees,
                'created_at' => $company->created_at,
                'updated_at' => $company->updated_at,
            ],
        ]);
    }
}
