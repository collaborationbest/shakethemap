```plaintext
├── app
│   └── [locale]
│       ├── (auth)
│       │   ├── login
│       │   │   └── page.tsx
│       └── forms
│           ├── create-offer
│           │   └── page.tsx
│           └── layout.tsx
├── components
│   └── forms
│       ├── fields
│       │   ├── BooleanField.tsx
│       │   ├── DateField.tsx
│       │   ├── FileField.tsx
│       │   ├── NumberField.tsx
│       │   ├── SelectField.tsx
│       │   └── TextField.tsx
│       └── layouts
│           ├── FormLayout.tsx
│           └── MultiStepLayout.tsx
│       
├── contexts
│   ├── FormContext.tsx
│   └── index.ts
├── features
│   ├── auth
│   │   ├── components
│   │   │   └── LoginForm.tsx
│   │   └── config
│   │       └── loginConfig.ts
│   └── offer
│       ├── components
│       │   ├── CreateOfferForm.tsx
│       │   └── steps
│       │       └── createOffer
│       │           ├── StepCreateOffer1.tsx
│       │           ├── StepCreateOffer2.tsx
│       │           ├── StepCreateOffer3.tsx
│       │           ├── StepCreateOffer4.tsx
│       │           ├── StepCreateOffer5.tsx
│       │           ├── StepCreateOffer6.tsx
│       │           ├── index.ts
│       │           └── stepCreateOfferRecap.tsx
│       └── config
│           └── createOfferConfig.ts
├── hooks
│   ├── useForm.ts
│   └── useFormValidation.ts
├── lib
│   └── validation
│       ├── schemas
│       │   ├── create-offer-schema.ts
│       │   └── login-schema.ts
│       └── validators.ts
├── locales
│   ├── en
│   │   └── forms
│   │       ├── createOffer.json
│   │       └── login.json
│   ├── en.json
│   └── fr
│       └── forms
│           ├── createOffer.json
│           └── login.json
└── types
    ├── conversations
    │   └── ConversationsStatus.ts
    └── forms
        ├── FormAction.ts
        ├── FormConfig.ts
        ├── FormField.ts
        ├── FormLayoutType.ts
        ├── FormMaxWidth.ts
        ├── FormSidebar.ts
        ├── FormState.ts
        ├── FormStep.ts
        ├── ValidationRule.ts
        └── index.ts
```


structure for form 

IMPORTANT : \
reusable components go into components folder \
feature specific components go into features folder \
components deeply linked to nextjs go into app folder but we keep it reallly simple 


two forms are already written : \
login form \
create offer form
