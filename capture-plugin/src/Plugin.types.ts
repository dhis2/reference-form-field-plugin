// Props passed by the Capture app to a form field plugin.
// Source of truth: dhis2/capture-app
//   src/core_modules/capture-core/components/D2Form/FormFieldPlugin/FormFieldPlugin.types.ts
// All keys are the plugin-side aliases configured in the Tracker Plugin
// Configurator, not data element / attribute ids.

type FieldMetadata = {
    name: string
    shortName: string
    code: string
    formName: string
    disabled: boolean
    compulsory: boolean
    description: string
    type: string
    displayInForms: boolean
    displayInReports: boolean
    optionSet?: any
    icon?: any
    unique?: any
    searchable?: boolean
    url?: string
    attributes?: Record<string, any>
}

export type FieldsMetadata = Record<string, FieldMetadata>

type FieldValueOptions = {
    valid?: boolean
    touched?: boolean
    error?: string
}

export type SetFieldValueProps = {
    fieldId: string
    value: any
    options?: FieldValueOptions
}

export type SetFieldValue = (values: SetFieldValueProps) => void

type SetContextFieldValueProps = {
    fieldId: 'geometry' | 'occurredAt' | 'enrolledAt'
    value: any
}

export type IDataEntryPluginProps = {
    orgUnitId: string
    values: Record<string, any>
    errors: Record<string, string[]>
    warnings: Record<string, string[]>
    formSubmitted: boolean
    viewMode: boolean
    fieldsMetadata: FieldsMetadata
    setFieldValue: SetFieldValue
    setContextFieldValue: (values: SetContextFieldValueProps) => void
}
