import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="mb-4 text-lg font-medium">Welcome to the Admin Panel!</h3>
                            <div className="flex gap-4">
                                <Link
                                    href={route('companies.index')}
                                    className="rounded-md bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-500"
                                >
                                    Manage Companies
                                </Link>
                                <Link
                                    href={route('employees.index')}
                                    className="rounded-md bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-500"
                                >
                                    Manage Employees
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
