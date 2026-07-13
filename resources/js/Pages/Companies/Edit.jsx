import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ company }) {
    const { data, setData, post, processing, errors } = useForm({
        name: company.name,
        email: company.email || '',
        website: company.website || '',
        logo: null,
        _method: 'PUT',
    });

    function submit(e) {
        e.preventDefault();
        post(route('companies.update', company.id));
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Company</h2>
            }
        >
            <Head title="Edit Company" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            {company.logo && (
                                <div className="mb-4">
                                    <InputLabel value="Current Logo" />
                                    <img
                                        src={`/storage/${company.logo}`}
                                        alt={company.name}
                                        className="mt-1 h-20 w-20 rounded object-cover"
                                    />
                                </div>
                            )}

                            <form onSubmit={submit} encType="multipart/form-data">
                                <div className="mb-4">
                                    <InputLabel htmlFor="name" value="Name" />
                                    <TextInput
                                        id="name"
                                        type="text"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div className="mb-4">
                                    <InputLabel htmlFor="email" value="Email" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        className="mt-1 block w-full"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div className="mb-4">
                                    <InputLabel htmlFor="website" value="Website" />
                                    <TextInput
                                        id="website"
                                        type="url"
                                        className="mt-1 block w-full"
                                        value={data.website}
                                        onChange={(e) => setData('website', e.target.value)}
                                        placeholder="https://example.com"
                                    />
                                    <InputError message={errors.website} className="mt-2" />
                                </div>

                                <div className="mb-4">
                                    <InputLabel htmlFor="logo" value="Logo (min 100x100)" />
                                    <input
                                        id="logo"
                                        type="file"
                                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                                        onChange={(e) => setData('logo', e.target.files[0])}
                                        accept="image/*"
                                    />
                                    <InputError message={errors.logo} className="mt-2" />
                                </div>

                                <div className="flex items-center justify-end">
                                    <Link
                                        href={route('companies.index')}
                                        className="rounded-md px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
                                    >
                                        Cancel
                                    </Link>
                                    <PrimaryButton className="ms-4" disabled={processing}>
                                        Update
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
