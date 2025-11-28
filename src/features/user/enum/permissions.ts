export interface PERMISSIONS {
    key: string;
    i18nKey: string;
}

export const PERMISSIONS: Record<string, PERMISSIONS[]>[] = [
    {
        'permissions.store': [
            { key: 'can_create_store', i18nKey: 'permissions.can_create_store' },
            { key: 'can_view_store', i18nKey: 'permissions.can_view_store' },
            { key: 'can_edit_store', i18nKey: 'permissions.can_edit_store' },
            { key: 'can_delete_store', i18nKey: 'permissions.can_delete_store' },
        ]
    },

    {
        'permissions.bill': [
            { key: 'can_create_bill', i18nKey: 'permissions.can_create_bill' },
            { key: 'can_view_bill', i18nKey: 'permissions.can_view_bill' },
            { key: 'can_edit_bill', i18nKey: 'permissions.can_edit_bill' },
            { key: 'can_delete_bill', i18nKey: 'permissions.can_delete_bill' },
        ]
    },

    {
        'permissions.unit': [
            { key: 'can_create_unit', i18nKey: 'permissions.can_create_unit' },
            { key: 'can_view_unit', i18nKey: 'permissions.can_view_unit' },
            { key: 'can_edit_unit', i18nKey: 'permissions.can_edit_unit' },
            { key: 'can_delete_unit', i18nKey: 'permissions.can_delete_unit' },
        ]
    },

    {
        'permissions.category': [
            { key: 'can_create_category', i18nKey: 'permissions.can_create_category' },
            { key: 'can_view_category', i18nKey: 'permissions.can_view_category' },
            { key: 'can_edit_category', i18nKey: 'permissions.can_edit_category' },
            { key: 'can_delete_category', i18nKey: 'permissions.can_delete_category' },
        ]
    },

    {
        'permissions.supplier': [
            { key: 'can_create_supplier', i18nKey: 'permissions.can_create_supplier' },
            { key: 'can_view_supplier', i18nKey: 'permissions.can_view_supplier' },
            { key: 'can_edit_supplier', i18nKey: 'permissions.can_edit_supplier' },
            { key: 'can_delete_supplier', i18nKey: 'permissions.can_delete_supplier' },
        ]
    },

    {
        'permissions.client': [
            { key: 'can_create_client', i18nKey: 'permissions.can_create_client' },
            { key: 'can_view_client', i18nKey: 'permissions.can_view_client' },
            { key: 'can_edit_client', i18nKey: 'permissions.can_edit_client' },
            { key: 'can_delete_client', i18nKey: 'permissions.can_delete_client' },
        ]
    },

    {
        'permissions.command': [
            { key: 'can_create_command', i18nKey: 'permissions.can_create_command' },
            { key: 'can_view_command', i18nKey: 'permissions.can_view_command' },
            { key: 'can_edit_command', i18nKey: 'permissions.can_edit_command' },
            { key: 'can_delete_command', i18nKey: 'permissions.can_delete_command' },
        ]
    },

    {
        'permissions.user': [
            { key: 'can_create_user', i18nKey: 'permissions.can_create_user' },
            { key: 'can_view_user', i18nKey: 'permissions.can_view_user' },
            { key: 'can_edit_user', i18nKey: 'permissions.can_edit_user' },
            { key: 'can_delete_user', i18nKey: 'permissions.can_delete_user' },
        ]
    },

    {
        'permissions.product': [
            { key: 'can_create_product', i18nKey: 'permissions.can_create_product' },
            { key: 'can_view_product', i18nKey: 'permissions.can_view_product' },
            { key: 'can_edit_product', i18nKey: 'permissions.can_edit_product' },
            { key: 'can_delete_product', i18nKey: 'permissions.can_delete_product' }
        ]
    },

    {
        'permissions.developer': [
            { key: 'developer', i18nKey: 'permissions.developer_access' }
        ]
    },
];