// Props passed by the Capture app to a form field plugin.
// Source of truth: dhis2/capture-app
//   src/core_modules/capture-core/components/D2Form/FormFieldPlugin/FormFieldPlugin.types.ts
// All keys are the plugin-side aliases configured in the Tracker Plugin
// Configurator, not data element / attribute ids.

type Icon = {
    name?: string
    color?: string
}

type Option = {
    code: string
    value: string | number | boolean
    text: string
    description?: string
    icon?: Icon
    attributes?: Record<string, any>
}

type OptionSet = {
    options: Option[]
    inputType: 'dropdown' | 'verticalRadiobuttons' | 'horizontalRadiobuttons'
    viewType?: 'ICON' | 'ICON_WITH_COLOR'
    emptyText?: string
    attributes?: Record<string, any>
}

type Unique = {
    generatable: boolean
    scope: 'entireSystem' | 'organisationUnit'
}

type SearchOperator =
    | 'LIKE'
    | 'SW'
    | 'EW'
    | 'EQ'
    | 'RANGE'
    | 'GE'
    | 'LE'
    | 'NULL'
    | '!NULL'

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
    optionSet?: OptionSet
    icon?: Icon
    unique?: Unique
    searchable?: boolean
    url?: string
    attributes?: Record<string, any>
    inherit?: boolean
    minCharactersToSearch?: number
    searchOperator?: SearchOperator
    allowFutureDate?: boolean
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

// orgUnit and scheduledAt: Capture 107.10.1 and later. Only the context
// fields the current form has can be set.
type ContextFieldId =
    | 'orgUnit'
    | 'enrolledAt'
    | 'occurredAt'
    | 'scheduledAt'
    | 'geometry'

type SetContextFieldValueProps = {
    fieldId: ContextFieldId
    value: any
}

// The orgUnit context value is an object, not an id
export type OrgUnitValue = {
    id: string
    name: string
    path?: string
}

// Field values keyed by alias, plus the context values the form has
// (orgUnit, enrolledAt, occurredAt, scheduledAt, geometry)
export type FormFieldValues = {
    // The org unit set in the form: the one the record is saved under
    orgUnit?: OrgUnitValue
    [alias: string]: any
}

// Ids of the record being edited, Capture 107.10.1 and later. Which ones
// are set depends on the page: see "What each page exposes" in the Capture
// form field plugin docs.
type ContextIds = {
    // The enrollment owner: where the tracked entity currently belongs.
    // Undefined on event programs and before an enrollment exists. For the
    // org unit set in the form, use values.orgUnit?.id.
    ownerOrgUnitId?: string
    programId?: string
    programStageId?: string
    enrollmentId?: string
    eventId?: string
    teiId?: string
}

export type IDataEntryPluginProps = ContextIds & {
    /**
     * @deprecated The org unit selected in Capture's top bar (Capture's
     * URL). It can be undefined. It will be removed in a future major
     * version. Use `values.orgUnit?.id` for the org unit in the form, or
     * `ownerOrgUnitId` for the enrollment owner.
     */
    orgUnitId?: string
    values: FormFieldValues
    errors: Record<string, string[]>
    warnings: Record<string, string[]>
    formSubmitted: boolean
    viewMode: boolean
    fieldsMetadata: FieldsMetadata
    setFieldValue: SetFieldValue
    setContextFieldValue: (values: SetContextFieldValueProps) => void
}
