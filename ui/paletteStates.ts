export const PALETTE_STATES = {
  'data-true': {
    every: {
      elevated: 'light:data-[state=true]:bg-(--palette-white)',
      outlined:
        'data-[state=true]:inset-ring data-[state=true]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=true]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=true]:text-(--palette-main-lightest) light:data-[state=true]:text-(--palette-main-darkest)',
      layered:
        'data-[state=true]:bg-(--palette-main-darkest) light:data-[state=true]:bg-(--palette-main-lightest)',
      raised: 'data-[state=true]:bg-(--palette-main-darker)',
      filled:
        'data-[state=true]:bg-(--palette-main-dark) light:data-[state=true]:bg-(--palette-main-light)',
      tinted:
        'data-[state=true]:text-(--palette-main-lighter) light:data-[state=true]:bg-(--palette-main-lighter) light:data-[state=true]:text-(--palette-main-darker)',
      bare: 'data-[state=true]:text-(--palette-main-light) light:data-[state=true]:text-(--palette-main-dark)',
      outlined: 'data-[state=true]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=true]:text-(--palette-accent-lightest) light:data-[state=true]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=true]:bg-(--palette-accent-darkest) light:data-[state=true]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=true]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=true]:bg-(--palette-accent-dark) light:data-[state=true]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=true]:text-(--palette-accent-lighter) light:data-[state=true]:bg-(--palette-accent-lighter) light:data-[state=true]:text-(--palette-accent-darker)',
      bare: 'data-[state=true]:text-(--palette-accent-light) light:data-[state=true]:text-(--palette-accent-dark)',
      outlined: 'data-[state=true]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=true]:text-(--palette-success-lightest) light:data-[state=true]:text-(--palette-success-darkest)',
      layered:
        'data-[state=true]:bg-(--palette-success-darkest) light:data-[state=true]:bg-(--palette-success-lightest)',
      raised: 'data-[state=true]:bg-(--palette-success-darker)',
      filled:
        'data-[state=true]:bg-(--palette-success-dark) light:data-[state=true]:bg-(--palette-success-light)',
      tinted:
        'data-[state=true]:text-(--palette-success-lighter) light:data-[state=true]:bg-(--palette-success-lighter) light:data-[state=true]:text-(--palette-success-darker)',
      bare: 'data-[state=true]:text-(--palette-success-light) light:data-[state=true]:text-(--palette-success-dark)',
      outlined: 'data-[state=true]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=true]:text-(--palette-warning-lightest) light:data-[state=true]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=true]:bg-(--palette-warning-darkest) light:data-[state=true]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=true]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=true]:bg-(--palette-warning-dark) light:data-[state=true]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=true]:text-(--palette-warning-lighter) light:data-[state=true]:bg-(--palette-warning-lighter) light:data-[state=true]:text-(--palette-warning-darker)',
      bare: 'data-[state=true]:text-(--palette-warning-light) light:data-[state=true]:text-(--palette-warning-dark)',
      outlined: 'data-[state=true]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=true]:text-(--palette-error-lightest) light:data-[state=true]:text-(--palette-error-darkest)',
      layered:
        'data-[state=true]:bg-(--palette-error-darkest) light:data-[state=true]:bg-(--palette-error-lightest)',
      raised: 'data-[state=true]:bg-(--palette-error-darker)',
      filled:
        'data-[state=true]:bg-(--palette-error-dark) light:data-[state=true]:bg-(--palette-error-light)',
      tinted:
        'data-[state=true]:text-(--palette-error-lighter) light:data-[state=true]:bg-(--palette-error-lighter) light:data-[state=true]:text-(--palette-error-darker)',
      bare: 'data-[state=true]:text-(--palette-error-light) light:data-[state=true]:text-(--palette-error-dark)',
      outlined: 'data-[state=true]:inset-ring-error',
    },
  },
  'data-active': {
    every: {
      elevated: 'light:data-[state=active]:bg-(--palette-white)',
      outlined:
        'data-[state=active]:inset-ring data-[state=active]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=active]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=active]:text-(--palette-main-lightest) light:data-[state=active]:text-(--palette-main-darkest)',
      layered:
        'data-[state=active]:bg-(--palette-main-darkest) light:data-[state=active]:bg-(--palette-main-lightest)',
      raised: 'data-[state=active]:bg-(--palette-main-darker)',
      filled:
        'data-[state=active]:bg-(--palette-main-dark) light:data-[state=active]:bg-(--palette-main-light)',
      tinted:
        'data-[state=active]:text-(--palette-main-lighter) light:data-[state=active]:bg-(--palette-main-lighter) light:data-[state=active]:text-(--palette-main-darker)',
      bare: 'data-[state=active]:text-(--palette-main-light) light:data-[state=active]:text-(--palette-main-dark)',
      outlined: 'data-[state=active]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=active]:text-(--palette-accent-lightest) light:data-[state=active]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=active]:bg-(--palette-accent-darkest) light:data-[state=active]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=active]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=active]:bg-(--palette-accent-dark) light:data-[state=active]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=active]:text-(--palette-accent-lighter) light:data-[state=active]:bg-(--palette-accent-lighter) light:data-[state=active]:text-(--palette-accent-darker)',
      bare: 'data-[state=active]:text-(--palette-accent-light) light:data-[state=active]:text-(--palette-accent-dark)',
      outlined: 'data-[state=active]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=active]:text-(--palette-success-lightest) light:data-[state=active]:text-(--palette-success-darkest)',
      layered:
        'data-[state=active]:bg-(--palette-success-darkest) light:data-[state=active]:bg-(--palette-success-lightest)',
      raised: 'data-[state=active]:bg-(--palette-success-darker)',
      filled:
        'data-[state=active]:bg-(--palette-success-dark) light:data-[state=active]:bg-(--palette-success-light)',
      tinted:
        'data-[state=active]:text-(--palette-success-lighter) light:data-[state=active]:bg-(--palette-success-lighter) light:data-[state=active]:text-(--palette-success-darker)',
      bare: 'data-[state=active]:text-(--palette-success-light) light:data-[state=active]:text-(--palette-success-dark)',
      outlined: 'data-[state=active]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=active]:text-(--palette-warning-lightest) light:data-[state=active]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=active]:bg-(--palette-warning-darkest) light:data-[state=active]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=active]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=active]:bg-(--palette-warning-dark) light:data-[state=active]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=active]:text-(--palette-warning-lighter) light:data-[state=active]:bg-(--palette-warning-lighter) light:data-[state=active]:text-(--palette-warning-darker)',
      bare: 'data-[state=active]:text-(--palette-warning-light) light:data-[state=active]:text-(--palette-warning-dark)',
      outlined: 'data-[state=active]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=active]:text-(--palette-error-lightest) light:data-[state=active]:text-(--palette-error-darkest)',
      layered:
        'data-[state=active]:bg-(--palette-error-darkest) light:data-[state=active]:bg-(--palette-error-lightest)',
      raised: 'data-[state=active]:bg-(--palette-error-darker)',
      filled:
        'data-[state=active]:bg-(--palette-error-dark) light:data-[state=active]:bg-(--palette-error-light)',
      tinted:
        'data-[state=active]:text-(--palette-error-lighter) light:data-[state=active]:bg-(--palette-error-lighter) light:data-[state=active]:text-(--palette-error-darker)',
      bare: 'data-[state=active]:text-(--palette-error-light) light:data-[state=active]:text-(--palette-error-dark)',
      outlined: 'data-[state=active]:inset-ring-error',
    },
  },
  'data-on': {
    every: {
      elevated: 'light:data-[state=on]:bg-(--palette-white)',
      outlined:
        'data-[state=on]:inset-ring data-[state=on]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=on]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=on]:text-(--palette-main-lightest) light:data-[state=on]:text-(--palette-main-darkest)',
      layered:
        'data-[state=on]:bg-(--palette-main-darkest) light:data-[state=on]:bg-(--palette-main-lightest)',
      raised: 'data-[state=on]:bg-(--palette-main-darker)',
      filled:
        'data-[state=on]:bg-(--palette-main-dark) light:data-[state=on]:bg-(--palette-main-light)',
      tinted:
        'data-[state=on]:text-(--palette-main-lighter) light:data-[state=on]:bg-(--palette-main-lighter) light:data-[state=on]:text-(--palette-main-darker)',
      bare: 'data-[state=on]:text-(--palette-main-light) light:data-[state=on]:text-(--palette-main-dark)',
      outlined: 'data-[state=on]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=on]:text-(--palette-accent-lightest) light:data-[state=on]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=on]:bg-(--palette-accent-darkest) light:data-[state=on]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=on]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=on]:bg-(--palette-accent-dark) light:data-[state=on]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=on]:text-(--palette-accent-lighter) light:data-[state=on]:bg-(--palette-accent-lighter) light:data-[state=on]:text-(--palette-accent-darker)',
      bare: 'data-[state=on]:text-(--palette-accent-light) light:data-[state=on]:text-(--palette-accent-dark)',
      outlined: 'data-[state=on]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=on]:text-(--palette-success-lightest) light:data-[state=on]:text-(--palette-success-darkest)',
      layered:
        'data-[state=on]:bg-(--palette-success-darkest) light:data-[state=on]:bg-(--palette-success-lightest)',
      raised: 'data-[state=on]:bg-(--palette-success-darker)',
      filled:
        'data-[state=on]:bg-(--palette-success-dark) light:data-[state=on]:bg-(--palette-success-light)',
      tinted:
        'data-[state=on]:text-(--palette-success-lighter) light:data-[state=on]:bg-(--palette-success-lighter) light:data-[state=on]:text-(--palette-success-darker)',
      bare: 'data-[state=on]:text-(--palette-success-light) light:data-[state=on]:text-(--palette-success-dark)',
      outlined: 'data-[state=on]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=on]:text-(--palette-warning-lightest) light:data-[state=on]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=on]:bg-(--palette-warning-darkest) light:data-[state=on]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=on]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=on]:bg-(--palette-warning-dark) light:data-[state=on]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=on]:text-(--palette-warning-lighter) light:data-[state=on]:bg-(--palette-warning-lighter) light:data-[state=on]:text-(--palette-warning-darker)',
      bare: 'data-[state=on]:text-(--palette-warning-light) light:data-[state=on]:text-(--palette-warning-dark)',
      outlined: 'data-[state=on]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=on]:text-(--palette-error-lightest) light:data-[state=on]:text-(--palette-error-darkest)',
      layered:
        'data-[state=on]:bg-(--palette-error-darkest) light:data-[state=on]:bg-(--palette-error-lightest)',
      raised: 'data-[state=on]:bg-(--palette-error-darker)',
      filled:
        'data-[state=on]:bg-(--palette-error-dark) light:data-[state=on]:bg-(--palette-error-light)',
      tinted:
        'data-[state=on]:text-(--palette-error-lighter) light:data-[state=on]:bg-(--palette-error-lighter) light:data-[state=on]:text-(--palette-error-darker)',
      bare: 'data-[state=on]:text-(--palette-error-light) light:data-[state=on]:text-(--palette-error-dark)',
      outlined: 'data-[state=on]:inset-ring-error',
    },
  },
  'data-open': {
    every: {
      elevated: 'light:data-[state=open]:bg-(--palette-white)',
      outlined:
        'data-[state=open]:inset-ring data-[state=open]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=open]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=open]:text-(--palette-main-lightest) light:data-[state=open]:text-(--palette-main-darkest)',
      layered:
        'data-[state=open]:bg-(--palette-main-darkest) light:data-[state=open]:bg-(--palette-main-lightest)',
      raised: 'data-[state=open]:bg-(--palette-main-darker)',
      filled:
        'data-[state=open]:bg-(--palette-main-dark) light:data-[state=open]:bg-(--palette-main-light)',
      tinted:
        'data-[state=open]:text-(--palette-main-lighter) light:data-[state=open]:bg-(--palette-main-lighter) light:data-[state=open]:text-(--palette-main-darker)',
      bare: 'data-[state=open]:text-(--palette-main-light) light:data-[state=open]:text-(--palette-main-dark)',
      outlined: 'data-[state=open]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=open]:text-(--palette-accent-lightest) light:data-[state=open]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=open]:bg-(--palette-accent-darkest) light:data-[state=open]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=open]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=open]:bg-(--palette-accent-dark) light:data-[state=open]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=open]:text-(--palette-accent-lighter) light:data-[state=open]:bg-(--palette-accent-lighter) light:data-[state=open]:text-(--palette-accent-darker)',
      bare: 'data-[state=open]:text-(--palette-accent-light) light:data-[state=open]:text-(--palette-accent-dark)',
      outlined: 'data-[state=open]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=open]:text-(--palette-success-lightest) light:data-[state=open]:text-(--palette-success-darkest)',
      layered:
        'data-[state=open]:bg-(--palette-success-darkest) light:data-[state=open]:bg-(--palette-success-lightest)',
      raised: 'data-[state=open]:bg-(--palette-success-darker)',
      filled:
        'data-[state=open]:bg-(--palette-success-dark) light:data-[state=open]:bg-(--palette-success-light)',
      tinted:
        'data-[state=open]:text-(--palette-success-lighter) light:data-[state=open]:bg-(--palette-success-lighter) light:data-[state=open]:text-(--palette-success-darker)',
      bare: 'data-[state=open]:text-(--palette-success-light) light:data-[state=open]:text-(--palette-success-dark)',
      outlined: 'data-[state=open]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=open]:text-(--palette-warning-lightest) light:data-[state=open]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=open]:bg-(--palette-warning-darkest) light:data-[state=open]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=open]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=open]:bg-(--palette-warning-dark) light:data-[state=open]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=open]:text-(--palette-warning-lighter) light:data-[state=open]:bg-(--palette-warning-lighter) light:data-[state=open]:text-(--palette-warning-darker)',
      bare: 'data-[state=open]:text-(--palette-warning-light) light:data-[state=open]:text-(--palette-warning-dark)',
      outlined: 'data-[state=open]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=open]:text-(--palette-error-lightest) light:data-[state=open]:text-(--palette-error-darkest)',
      layered:
        'data-[state=open]:bg-(--palette-error-darkest) light:data-[state=open]:bg-(--palette-error-lightest)',
      raised: 'data-[state=open]:bg-(--palette-error-darker)',
      filled:
        'data-[state=open]:bg-(--palette-error-dark) light:data-[state=open]:bg-(--palette-error-light)',
      tinted:
        'data-[state=open]:text-(--palette-error-lighter) light:data-[state=open]:bg-(--palette-error-lighter) light:data-[state=open]:text-(--palette-error-darker)',
      bare: 'data-[state=open]:text-(--palette-error-light) light:data-[state=open]:text-(--palette-error-dark)',
      outlined: 'data-[state=open]:inset-ring-error',
    },
  },
  'data-checked': {
    every: {
      elevated: 'light:data-[state=checked]:bg-(--palette-white)',
      outlined:
        'data-[state=checked]:inset-ring data-[state=checked]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=checked]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=checked]:text-(--palette-main-lightest) light:data-[state=checked]:text-(--palette-main-darkest)',
      layered:
        'data-[state=checked]:bg-(--palette-main-darkest) light:data-[state=checked]:bg-(--palette-main-lightest)',
      raised: 'data-[state=checked]:bg-(--palette-main-darker)',
      filled:
        'data-[state=checked]:bg-(--palette-main-dark) light:data-[state=checked]:bg-(--palette-main-light)',
      tinted:
        'data-[state=checked]:text-(--palette-main-lighter) light:data-[state=checked]:bg-(--palette-main-lighter) light:data-[state=checked]:text-(--palette-main-darker)',
      bare: 'data-[state=checked]:text-(--palette-main-light) light:data-[state=checked]:text-(--palette-main-dark)',
      outlined: 'data-[state=checked]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=checked]:text-(--palette-accent-lightest) light:data-[state=checked]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=checked]:bg-(--palette-accent-darkest) light:data-[state=checked]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=checked]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=checked]:bg-(--palette-accent-dark) light:data-[state=checked]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=checked]:text-(--palette-accent-lighter) light:data-[state=checked]:bg-(--palette-accent-lighter) light:data-[state=checked]:text-(--palette-accent-darker)',
      bare: 'data-[state=checked]:text-(--palette-accent-light) light:data-[state=checked]:text-(--palette-accent-dark)',
      outlined: 'data-[state=checked]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=checked]:text-(--palette-success-lightest) light:data-[state=checked]:text-(--palette-success-darkest)',
      layered:
        'data-[state=checked]:bg-(--palette-success-darkest) light:data-[state=checked]:bg-(--palette-success-lightest)',
      raised: 'data-[state=checked]:bg-(--palette-success-darker)',
      filled:
        'data-[state=checked]:bg-(--palette-success-dark) light:data-[state=checked]:bg-(--palette-success-light)',
      tinted:
        'data-[state=checked]:text-(--palette-success-lighter) light:data-[state=checked]:bg-(--palette-success-lighter) light:data-[state=checked]:text-(--palette-success-darker)',
      bare: 'data-[state=checked]:text-(--palette-success-light) light:data-[state=checked]:text-(--palette-success-dark)',
      outlined: 'data-[state=checked]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=checked]:text-(--palette-warning-lightest) light:data-[state=checked]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=checked]:bg-(--palette-warning-darkest) light:data-[state=checked]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=checked]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=checked]:bg-(--palette-warning-dark) light:data-[state=checked]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=checked]:text-(--palette-warning-lighter) light:data-[state=checked]:bg-(--palette-warning-lighter) light:data-[state=checked]:text-(--palette-warning-darker)',
      bare: 'data-[state=checked]:text-(--palette-warning-light) light:data-[state=checked]:text-(--palette-warning-dark)',
      outlined: 'data-[state=checked]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=checked]:text-(--palette-error-lightest) light:data-[state=checked]:text-(--palette-error-darkest)',
      layered:
        'data-[state=checked]:bg-(--palette-error-darkest) light:data-[state=checked]:bg-(--palette-error-lightest)',
      raised: 'data-[state=checked]:bg-(--palette-error-darker)',
      filled:
        'data-[state=checked]:bg-(--palette-error-dark) light:data-[state=checked]:bg-(--palette-error-light)',
      tinted:
        'data-[state=checked]:text-(--palette-error-lighter) light:data-[state=checked]:bg-(--palette-error-lighter) light:data-[state=checked]:text-(--palette-error-darker)',
      bare: 'data-[state=checked]:text-(--palette-error-light) light:data-[state=checked]:text-(--palette-error-dark)',
      outlined: 'data-[state=checked]:inset-ring-error',
    },
  },
  'data-false': {
    every: {
      elevated: 'light:data-[state=false]:bg-(--palette-white)',
      outlined:
        'data-[state=false]:inset-ring data-[state=false]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=false]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=false]:text-(--palette-main-lightest) light:data-[state=false]:text-(--palette-main-darkest)',
      layered:
        'data-[state=false]:bg-(--palette-main-darkest) light:data-[state=false]:bg-(--palette-main-lightest)',
      raised: 'data-[state=false]:bg-(--palette-main-darker)',
      filled:
        'data-[state=false]:bg-(--palette-main-dark) light:data-[state=false]:bg-(--palette-main-light)',
      tinted:
        'data-[state=false]:text-(--palette-main-lighter) light:data-[state=false]:bg-(--palette-main-lighter) light:data-[state=false]:text-(--palette-main-darker)',
      bare: 'data-[state=false]:text-(--palette-main-light) light:data-[state=false]:text-(--palette-main-dark)',
      outlined: 'data-[state=false]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=false]:text-(--palette-accent-lightest) light:data-[state=false]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=false]:bg-(--palette-accent-darkest) light:data-[state=false]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=false]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=false]:bg-(--palette-accent-dark) light:data-[state=false]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=false]:text-(--palette-accent-lighter) light:data-[state=false]:bg-(--palette-accent-lighter) light:data-[state=false]:text-(--palette-accent-darker)',
      bare: 'data-[state=false]:text-(--palette-accent-light) light:data-[state=false]:text-(--palette-accent-dark)',
      outlined: 'data-[state=false]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=false]:text-(--palette-success-lightest) light:data-[state=false]:text-(--palette-success-darkest)',
      layered:
        'data-[state=false]:bg-(--palette-success-darkest) light:data-[state=false]:bg-(--palette-success-lightest)',
      raised: 'data-[state=false]:bg-(--palette-success-darker)',
      filled:
        'data-[state=false]:bg-(--palette-success-dark) light:data-[state=false]:bg-(--palette-success-light)',
      tinted:
        'data-[state=false]:text-(--palette-success-lighter) light:data-[state=false]:bg-(--palette-success-lighter) light:data-[state=false]:text-(--palette-success-darker)',
      bare: 'data-[state=false]:text-(--palette-success-light) light:data-[state=false]:text-(--palette-success-dark)',
      outlined: 'data-[state=false]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=false]:text-(--palette-warning-lightest) light:data-[state=false]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=false]:bg-(--palette-warning-darkest) light:data-[state=false]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=false]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=false]:bg-(--palette-warning-dark) light:data-[state=false]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=false]:text-(--palette-warning-lighter) light:data-[state=false]:bg-(--palette-warning-lighter) light:data-[state=false]:text-(--palette-warning-darker)',
      bare: 'data-[state=false]:text-(--palette-warning-light) light:data-[state=false]:text-(--palette-warning-dark)',
      outlined: 'data-[state=false]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=false]:text-(--palette-error-lightest) light:data-[state=false]:text-(--palette-error-darkest)',
      layered:
        'data-[state=false]:bg-(--palette-error-darkest) light:data-[state=false]:bg-(--palette-error-lightest)',
      raised: 'data-[state=false]:bg-(--palette-error-darker)',
      filled:
        'data-[state=false]:bg-(--palette-error-dark) light:data-[state=false]:bg-(--palette-error-light)',
      tinted:
        'data-[state=false]:text-(--palette-error-lighter) light:data-[state=false]:bg-(--palette-error-lighter) light:data-[state=false]:text-(--palette-error-darker)',
      bare: 'data-[state=false]:text-(--palette-error-light) light:data-[state=false]:text-(--palette-error-dark)',
      outlined: 'data-[state=false]:inset-ring-error',
    },
  },
  'data-inactive': {
    every: {
      elevated: 'light:data-[state=inactive]:bg-(--palette-white)',
      outlined:
        'data-[state=inactive]:inset-ring data-[state=inactive]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=inactive]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=inactive]:text-(--palette-main-lightest) light:data-[state=inactive]:text-(--palette-main-darkest)',
      layered:
        'data-[state=inactive]:bg-(--palette-main-darkest) light:data-[state=inactive]:bg-(--palette-main-lightest)',
      raised: 'data-[state=inactive]:bg-(--palette-main-darker)',
      filled:
        'data-[state=inactive]:bg-(--palette-main-dark) light:data-[state=inactive]:bg-(--palette-main-light)',
      tinted:
        'data-[state=inactive]:text-(--palette-main-lighter) light:data-[state=inactive]:bg-(--palette-main-lighter) light:data-[state=inactive]:text-(--palette-main-darker)',
      bare: 'data-[state=inactive]:text-(--palette-main-light) light:data-[state=inactive]:text-(--palette-main-dark)',
      outlined: 'data-[state=inactive]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=inactive]:text-(--palette-accent-lightest) light:data-[state=inactive]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=inactive]:bg-(--palette-accent-darkest) light:data-[state=inactive]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=inactive]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=inactive]:bg-(--palette-accent-dark) light:data-[state=inactive]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=inactive]:text-(--palette-accent-lighter) light:data-[state=inactive]:bg-(--palette-accent-lighter) light:data-[state=inactive]:text-(--palette-accent-darker)',
      bare: 'data-[state=inactive]:text-(--palette-accent-light) light:data-[state=inactive]:text-(--palette-accent-dark)',
      outlined: 'data-[state=inactive]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=inactive]:text-(--palette-success-lightest) light:data-[state=inactive]:text-(--palette-success-darkest)',
      layered:
        'data-[state=inactive]:bg-(--palette-success-darkest) light:data-[state=inactive]:bg-(--palette-success-lightest)',
      raised: 'data-[state=inactive]:bg-(--palette-success-darker)',
      filled:
        'data-[state=inactive]:bg-(--palette-success-dark) light:data-[state=inactive]:bg-(--palette-success-light)',
      tinted:
        'data-[state=inactive]:text-(--palette-success-lighter) light:data-[state=inactive]:bg-(--palette-success-lighter) light:data-[state=inactive]:text-(--palette-success-darker)',
      bare: 'data-[state=inactive]:text-(--palette-success-light) light:data-[state=inactive]:text-(--palette-success-dark)',
      outlined: 'data-[state=inactive]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=inactive]:text-(--palette-warning-lightest) light:data-[state=inactive]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=inactive]:bg-(--palette-warning-darkest) light:data-[state=inactive]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=inactive]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=inactive]:bg-(--palette-warning-dark) light:data-[state=inactive]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=inactive]:text-(--palette-warning-lighter) light:data-[state=inactive]:bg-(--palette-warning-lighter) light:data-[state=inactive]:text-(--palette-warning-darker)',
      bare: 'data-[state=inactive]:text-(--palette-warning-light) light:data-[state=inactive]:text-(--palette-warning-dark)',
      outlined: 'data-[state=inactive]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=inactive]:text-(--palette-error-lightest) light:data-[state=inactive]:text-(--palette-error-darkest)',
      layered:
        'data-[state=inactive]:bg-(--palette-error-darkest) light:data-[state=inactive]:bg-(--palette-error-lightest)',
      raised: 'data-[state=inactive]:bg-(--palette-error-darker)',
      filled:
        'data-[state=inactive]:bg-(--palette-error-dark) light:data-[state=inactive]:bg-(--palette-error-light)',
      tinted:
        'data-[state=inactive]:text-(--palette-error-lighter) light:data-[state=inactive]:bg-(--palette-error-lighter) light:data-[state=inactive]:text-(--palette-error-darker)',
      bare: 'data-[state=inactive]:text-(--palette-error-light) light:data-[state=inactive]:text-(--palette-error-dark)',
      outlined: 'data-[state=inactive]:inset-ring-error',
    },
  },
  'data-off': {
    every: {
      elevated: 'light:data-[state=off]:bg-(--palette-white)',
      outlined:
        'data-[state=off]:inset-ring data-[state=off]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=off]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=off]:text-(--palette-main-lightest) light:data-[state=off]:text-(--palette-main-darkest)',
      layered:
        'data-[state=off]:bg-(--palette-main-darkest) light:data-[state=off]:bg-(--palette-main-lightest)',
      raised: 'data-[state=off]:bg-(--palette-main-darker)',
      filled:
        'data-[state=off]:bg-(--palette-main-dark) light:data-[state=off]:bg-(--palette-main-light)',
      tinted:
        'data-[state=off]:text-(--palette-main-lighter) light:data-[state=off]:bg-(--palette-main-lighter) light:data-[state=off]:text-(--palette-main-darker)',
      bare: 'data-[state=off]:text-(--palette-main-light) light:data-[state=off]:text-(--palette-main-dark)',
      outlined: 'data-[state=off]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=off]:text-(--palette-accent-lightest) light:data-[state=off]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=off]:bg-(--palette-accent-darkest) light:data-[state=off]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=off]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=off]:bg-(--palette-accent-dark) light:data-[state=off]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=off]:text-(--palette-accent-lighter) light:data-[state=off]:bg-(--palette-accent-lighter) light:data-[state=off]:text-(--palette-accent-darker)',
      bare: 'data-[state=off]:text-(--palette-accent-light) light:data-[state=off]:text-(--palette-accent-dark)',
      outlined: 'data-[state=off]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=off]:text-(--palette-success-lightest) light:data-[state=off]:text-(--palette-success-darkest)',
      layered:
        'data-[state=off]:bg-(--palette-success-darkest) light:data-[state=off]:bg-(--palette-success-lightest)',
      raised: 'data-[state=off]:bg-(--palette-success-darker)',
      filled:
        'data-[state=off]:bg-(--palette-success-dark) light:data-[state=off]:bg-(--palette-success-light)',
      tinted:
        'data-[state=off]:text-(--palette-success-lighter) light:data-[state=off]:bg-(--palette-success-lighter) light:data-[state=off]:text-(--palette-success-darker)',
      bare: 'data-[state=off]:text-(--palette-success-light) light:data-[state=off]:text-(--palette-success-dark)',
      outlined: 'data-[state=off]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=off]:text-(--palette-warning-lightest) light:data-[state=off]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=off]:bg-(--palette-warning-darkest) light:data-[state=off]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=off]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=off]:bg-(--palette-warning-dark) light:data-[state=off]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=off]:text-(--palette-warning-lighter) light:data-[state=off]:bg-(--palette-warning-lighter) light:data-[state=off]:text-(--palette-warning-darker)',
      bare: 'data-[state=off]:text-(--palette-warning-light) light:data-[state=off]:text-(--palette-warning-dark)',
      outlined: 'data-[state=off]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=off]:text-(--palette-error-lightest) light:data-[state=off]:text-(--palette-error-darkest)',
      layered:
        'data-[state=off]:bg-(--palette-error-darkest) light:data-[state=off]:bg-(--palette-error-lightest)',
      raised: 'data-[state=off]:bg-(--palette-error-darker)',
      filled:
        'data-[state=off]:bg-(--palette-error-dark) light:data-[state=off]:bg-(--palette-error-light)',
      tinted:
        'data-[state=off]:text-(--palette-error-lighter) light:data-[state=off]:bg-(--palette-error-lighter) light:data-[state=off]:text-(--palette-error-darker)',
      bare: 'data-[state=off]:text-(--palette-error-light) light:data-[state=off]:text-(--palette-error-dark)',
      outlined: 'data-[state=off]:inset-ring-error',
    },
  },
  'data-closed': {
    every: {
      elevated: 'light:data-[state=closed]:bg-(--palette-white)',
      outlined:
        'data-[state=closed]:inset-ring data-[state=closed]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=closed]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=closed]:text-(--palette-main-lightest) light:data-[state=closed]:text-(--palette-main-darkest)',
      layered:
        'data-[state=closed]:bg-(--palette-main-darkest) light:data-[state=closed]:bg-(--palette-main-lightest)',
      raised: 'data-[state=closed]:bg-(--palette-main-darker)',
      filled:
        'data-[state=closed]:bg-(--palette-main-dark) light:data-[state=closed]:bg-(--palette-main-light)',
      tinted:
        'data-[state=closed]:text-(--palette-main-lighter) light:data-[state=closed]:bg-(--palette-main-lighter) light:data-[state=closed]:text-(--palette-main-darker)',
      bare: 'data-[state=closed]:text-(--palette-main-light) light:data-[state=closed]:text-(--palette-main-dark)',
      outlined: 'data-[state=closed]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=closed]:text-(--palette-accent-lightest) light:data-[state=closed]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=closed]:bg-(--palette-accent-darkest) light:data-[state=closed]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=closed]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=closed]:bg-(--palette-accent-dark) light:data-[state=closed]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=closed]:text-(--palette-accent-lighter) light:data-[state=closed]:bg-(--palette-accent-lighter) light:data-[state=closed]:text-(--palette-accent-darker)',
      bare: 'data-[state=closed]:text-(--palette-accent-light) light:data-[state=closed]:text-(--palette-accent-dark)',
      outlined: 'data-[state=closed]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=closed]:text-(--palette-success-lightest) light:data-[state=closed]:text-(--palette-success-darkest)',
      layered:
        'data-[state=closed]:bg-(--palette-success-darkest) light:data-[state=closed]:bg-(--palette-success-lightest)',
      raised: 'data-[state=closed]:bg-(--palette-success-darker)',
      filled:
        'data-[state=closed]:bg-(--palette-success-dark) light:data-[state=closed]:bg-(--palette-success-light)',
      tinted:
        'data-[state=closed]:text-(--palette-success-lighter) light:data-[state=closed]:bg-(--palette-success-lighter) light:data-[state=closed]:text-(--palette-success-darker)',
      bare: 'data-[state=closed]:text-(--palette-success-light) light:data-[state=closed]:text-(--palette-success-dark)',
      outlined: 'data-[state=closed]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=closed]:text-(--palette-warning-lightest) light:data-[state=closed]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=closed]:bg-(--palette-warning-darkest) light:data-[state=closed]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=closed]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=closed]:bg-(--palette-warning-dark) light:data-[state=closed]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=closed]:text-(--palette-warning-lighter) light:data-[state=closed]:bg-(--palette-warning-lighter) light:data-[state=closed]:text-(--palette-warning-darker)',
      bare: 'data-[state=closed]:text-(--palette-warning-light) light:data-[state=closed]:text-(--palette-warning-dark)',
      outlined: 'data-[state=closed]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=closed]:text-(--palette-error-lightest) light:data-[state=closed]:text-(--palette-error-darkest)',
      layered:
        'data-[state=closed]:bg-(--palette-error-darkest) light:data-[state=closed]:bg-(--palette-error-lightest)',
      raised: 'data-[state=closed]:bg-(--palette-error-darker)',
      filled:
        'data-[state=closed]:bg-(--palette-error-dark) light:data-[state=closed]:bg-(--palette-error-light)',
      tinted:
        'data-[state=closed]:text-(--palette-error-lighter) light:data-[state=closed]:bg-(--palette-error-lighter) light:data-[state=closed]:text-(--palette-error-darker)',
      bare: 'data-[state=closed]:text-(--palette-error-light) light:data-[state=closed]:text-(--palette-error-dark)',
      outlined: 'data-[state=closed]:inset-ring-error',
    },
  },
  'data-unchecked': {
    every: {
      elevated: 'light:data-[state=unchecked]:bg-(--palette-white)',
      outlined:
        'data-[state=unchecked]:inset-ring data-[state=unchecked]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 data-[state=unchecked]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'data-[state=unchecked]:text-(--palette-main-lightest) light:data-[state=unchecked]:text-(--palette-main-darkest)',
      layered:
        'data-[state=unchecked]:bg-(--palette-main-darkest) light:data-[state=unchecked]:bg-(--palette-main-lightest)',
      raised: 'data-[state=unchecked]:bg-(--palette-main-darker)',
      filled:
        'data-[state=unchecked]:bg-(--palette-main-dark) light:data-[state=unchecked]:bg-(--palette-main-light)',
      tinted:
        'data-[state=unchecked]:text-(--palette-main-lighter) light:data-[state=unchecked]:bg-(--palette-main-lighter) light:data-[state=unchecked]:text-(--palette-main-darker)',
      bare: 'data-[state=unchecked]:text-(--palette-main-light) light:data-[state=unchecked]:text-(--palette-main-dark)',
      outlined: 'data-[state=unchecked]:inset-ring-main',
    },
    accent: {
      ends: 'data-[state=unchecked]:text-(--palette-accent-lightest) light:data-[state=unchecked]:text-(--palette-accent-darkest)',
      layered:
        'data-[state=unchecked]:bg-(--palette-accent-darkest) light:data-[state=unchecked]:bg-(--palette-accent-lightest)',
      raised: 'data-[state=unchecked]:bg-(--palette-accent-darker)',
      filled:
        'data-[state=unchecked]:bg-(--palette-accent-dark) light:data-[state=unchecked]:bg-(--palette-accent-light)',
      tinted:
        'data-[state=unchecked]:text-(--palette-accent-lighter) light:data-[state=unchecked]:bg-(--palette-accent-lighter) light:data-[state=unchecked]:text-(--palette-accent-darker)',
      bare: 'data-[state=unchecked]:text-(--palette-accent-light) light:data-[state=unchecked]:text-(--palette-accent-dark)',
      outlined: 'data-[state=unchecked]:inset-ring-accent',
    },
    success: {
      ends: 'data-[state=unchecked]:text-(--palette-success-lightest) light:data-[state=unchecked]:text-(--palette-success-darkest)',
      layered:
        'data-[state=unchecked]:bg-(--palette-success-darkest) light:data-[state=unchecked]:bg-(--palette-success-lightest)',
      raised: 'data-[state=unchecked]:bg-(--palette-success-darker)',
      filled:
        'data-[state=unchecked]:bg-(--palette-success-dark) light:data-[state=unchecked]:bg-(--palette-success-light)',
      tinted:
        'data-[state=unchecked]:text-(--palette-success-lighter) light:data-[state=unchecked]:bg-(--palette-success-lighter) light:data-[state=unchecked]:text-(--palette-success-darker)',
      bare: 'data-[state=unchecked]:text-(--palette-success-light) light:data-[state=unchecked]:text-(--palette-success-dark)',
      outlined: 'data-[state=unchecked]:inset-ring-success',
    },
    warning: {
      ends: 'data-[state=unchecked]:text-(--palette-warning-lightest) light:data-[state=unchecked]:text-(--palette-warning-darkest)',
      layered:
        'data-[state=unchecked]:bg-(--palette-warning-darkest) light:data-[state=unchecked]:bg-(--palette-warning-lightest)',
      raised: 'data-[state=unchecked]:bg-(--palette-warning-darker)',
      filled:
        'data-[state=unchecked]:bg-(--palette-warning-dark) light:data-[state=unchecked]:bg-(--palette-warning-light)',
      tinted:
        'data-[state=unchecked]:text-(--palette-warning-lighter) light:data-[state=unchecked]:bg-(--palette-warning-lighter) light:data-[state=unchecked]:text-(--palette-warning-darker)',
      bare: 'data-[state=unchecked]:text-(--palette-warning-light) light:data-[state=unchecked]:text-(--palette-warning-dark)',
      outlined: 'data-[state=unchecked]:inset-ring-warning',
    },
    error: {
      ends: 'data-[state=unchecked]:text-(--palette-error-lightest) light:data-[state=unchecked]:text-(--palette-error-darkest)',
      layered:
        'data-[state=unchecked]:bg-(--palette-error-darkest) light:data-[state=unchecked]:bg-(--palette-error-lightest)',
      raised: 'data-[state=unchecked]:bg-(--palette-error-darker)',
      filled:
        'data-[state=unchecked]:bg-(--palette-error-dark) light:data-[state=unchecked]:bg-(--palette-error-light)',
      tinted:
        'data-[state=unchecked]:text-(--palette-error-lighter) light:data-[state=unchecked]:bg-(--palette-error-lighter) light:data-[state=unchecked]:text-(--palette-error-darker)',
      bare: 'data-[state=unchecked]:text-(--palette-error-light) light:data-[state=unchecked]:text-(--palette-error-dark)',
      outlined: 'data-[state=unchecked]:inset-ring-error',
    },
  },
  'aria-selected-true': {
    every: {
      elevated: 'light:aria-selected:bg-(--palette-white)',
      outlined:
        'aria-selected:inset-ring aria-selected:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 aria-selected:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'aria-selected:text-(--palette-main-lightest) light:aria-selected:text-(--palette-main-darkest)',
      layered:
        'aria-selected:bg-(--palette-main-darkest) light:aria-selected:bg-(--palette-main-lightest)',
      raised: 'aria-selected:bg-(--palette-main-darker)',
      filled: 'aria-selected:bg-(--palette-main-dark) light:aria-selected:bg-(--palette-main-light)',
      tinted:
        'aria-selected:text-(--palette-main-lighter) light:aria-selected:bg-(--palette-main-lighter) light:aria-selected:text-(--palette-main-darker)',
      bare: 'aria-selected:text-(--palette-main-light) light:aria-selected:text-(--palette-main-dark)',
      outlined: 'aria-selected:inset-ring-main',
    },
    accent: {
      ends: 'aria-selected:text-(--palette-accent-lightest) light:aria-selected:text-(--palette-accent-darkest)',
      layered:
        'aria-selected:bg-(--palette-accent-darkest) light:aria-selected:bg-(--palette-accent-lightest)',
      raised: 'aria-selected:bg-(--palette-accent-darker)',
      filled:
        'aria-selected:bg-(--palette-accent-dark) light:aria-selected:bg-(--palette-accent-light)',
      tinted:
        'aria-selected:text-(--palette-accent-lighter) light:aria-selected:bg-(--palette-accent-lighter) light:aria-selected:text-(--palette-accent-darker)',
      bare: 'aria-selected:text-(--palette-accent-light) light:aria-selected:text-(--palette-accent-dark)',
      outlined: 'aria-selected:inset-ring-accent',
    },
    success: {
      ends: 'aria-selected:text-(--palette-success-lightest) light:aria-selected:text-(--palette-success-darkest)',
      layered:
        'aria-selected:bg-(--palette-success-darkest) light:aria-selected:bg-(--palette-success-lightest)',
      raised: 'aria-selected:bg-(--palette-success-darker)',
      filled:
        'aria-selected:bg-(--palette-success-dark) light:aria-selected:bg-(--palette-success-light)',
      tinted:
        'aria-selected:text-(--palette-success-lighter) light:aria-selected:bg-(--palette-success-lighter) light:aria-selected:text-(--palette-success-darker)',
      bare: 'aria-selected:text-(--palette-success-light) light:aria-selected:text-(--palette-success-dark)',
      outlined: 'aria-selected:inset-ring-success',
    },
    warning: {
      ends: 'aria-selected:text-(--palette-warning-lightest) light:aria-selected:text-(--palette-warning-darkest)',
      layered:
        'aria-selected:bg-(--palette-warning-darkest) light:aria-selected:bg-(--palette-warning-lightest)',
      raised: 'aria-selected:bg-(--palette-warning-darker)',
      filled:
        'aria-selected:bg-(--palette-warning-dark) light:aria-selected:bg-(--palette-warning-light)',
      tinted:
        'aria-selected:text-(--palette-warning-lighter) light:aria-selected:bg-(--palette-warning-lighter) light:aria-selected:text-(--palette-warning-darker)',
      bare: 'aria-selected:text-(--palette-warning-light) light:aria-selected:text-(--palette-warning-dark)',
      outlined: 'aria-selected:inset-ring-warning',
    },
    error: {
      ends: 'aria-selected:text-(--palette-error-lightest) light:aria-selected:text-(--palette-error-darkest)',
      layered:
        'aria-selected:bg-(--palette-error-darkest) light:aria-selected:bg-(--palette-error-lightest)',
      raised: 'aria-selected:bg-(--palette-error-darker)',
      filled: 'aria-selected:bg-(--palette-error-dark) light:aria-selected:bg-(--palette-error-light)',
      tinted:
        'aria-selected:text-(--palette-error-lighter) light:aria-selected:bg-(--palette-error-lighter) light:aria-selected:text-(--palette-error-darker)',
      bare: 'aria-selected:text-(--palette-error-light) light:aria-selected:text-(--palette-error-dark)',
      outlined: 'aria-selected:inset-ring-error',
    },
  },
  'aria-selected-false': {
    every: {
      elevated: 'light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-white)',
      outlined:
        'not-[[aria-selected]:not([aria-selected=false])]:inset-ring not-[[aria-selected]:not([aria-selected=false])]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 not-[[aria-selected]:not([aria-selected=false])]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-lightest) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-darkest)',
      layered:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-darkest) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-lightest)',
      raised: 'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-darker)',
      filled:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-dark) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-light)',
      tinted:
        'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-main-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-darker)',
      bare: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-light) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-main-dark)',
      outlined: 'not-[[aria-selected]:not([aria-selected=false])]:inset-ring-main',
    },
    accent: {
      ends: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-lightest) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-darkest)',
      layered:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-darkest) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-lightest)',
      raised: 'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-darker)',
      filled:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-dark) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-light)',
      tinted:
        'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-accent-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-darker)',
      bare: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-light) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-accent-dark)',
      outlined: 'not-[[aria-selected]:not([aria-selected=false])]:inset-ring-accent',
    },
    success: {
      ends: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-lightest) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-darkest)',
      layered:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-darkest) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-lightest)',
      raised: 'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-darker)',
      filled:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-dark) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-light)',
      tinted:
        'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-success-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-darker)',
      bare: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-light) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-success-dark)',
      outlined: 'not-[[aria-selected]:not([aria-selected=false])]:inset-ring-success',
    },
    warning: {
      ends: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-lightest) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-darkest)',
      layered:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-darkest) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-lightest)',
      raised: 'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-darker)',
      filled:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-dark) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-light)',
      tinted:
        'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-warning-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-darker)',
      bare: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-light) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-warning-dark)',
      outlined: 'not-[[aria-selected]:not([aria-selected=false])]:inset-ring-warning',
    },
    error: {
      ends: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-lightest) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-darkest)',
      layered:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-darkest) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-lightest)',
      raised: 'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-darker)',
      filled:
        'not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-dark) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-light)',
      tinted:
        'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:bg-(--palette-error-lighter) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-darker)',
      bare: 'not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-light) light:not-[[aria-selected]:not([aria-selected=false])]:text-(--palette-error-dark)',
      outlined: 'not-[[aria-selected]:not([aria-selected=false])]:inset-ring-error',
    },
  },
  'aria-pressed-true': {
    every: {
      elevated: 'light:aria-pressed:bg-(--palette-white)',
      outlined:
        'aria-pressed:inset-ring aria-pressed:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 aria-pressed:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'aria-pressed:text-(--palette-main-lightest) light:aria-pressed:text-(--palette-main-darkest)',
      layered:
        'aria-pressed:bg-(--palette-main-darkest) light:aria-pressed:bg-(--palette-main-lightest)',
      raised: 'aria-pressed:bg-(--palette-main-darker)',
      filled: 'aria-pressed:bg-(--palette-main-dark) light:aria-pressed:bg-(--palette-main-light)',
      tinted:
        'aria-pressed:text-(--palette-main-lighter) light:aria-pressed:bg-(--palette-main-lighter) light:aria-pressed:text-(--palette-main-darker)',
      bare: 'aria-pressed:text-(--palette-main-light) light:aria-pressed:text-(--palette-main-dark)',
      outlined: 'aria-pressed:inset-ring-main',
    },
    accent: {
      ends: 'aria-pressed:text-(--palette-accent-lightest) light:aria-pressed:text-(--palette-accent-darkest)',
      layered:
        'aria-pressed:bg-(--palette-accent-darkest) light:aria-pressed:bg-(--palette-accent-lightest)',
      raised: 'aria-pressed:bg-(--palette-accent-darker)',
      filled: 'aria-pressed:bg-(--palette-accent-dark) light:aria-pressed:bg-(--palette-accent-light)',
      tinted:
        'aria-pressed:text-(--palette-accent-lighter) light:aria-pressed:bg-(--palette-accent-lighter) light:aria-pressed:text-(--palette-accent-darker)',
      bare: 'aria-pressed:text-(--palette-accent-light) light:aria-pressed:text-(--palette-accent-dark)',
      outlined: 'aria-pressed:inset-ring-accent',
    },
    success: {
      ends: 'aria-pressed:text-(--palette-success-lightest) light:aria-pressed:text-(--palette-success-darkest)',
      layered:
        'aria-pressed:bg-(--palette-success-darkest) light:aria-pressed:bg-(--palette-success-lightest)',
      raised: 'aria-pressed:bg-(--palette-success-darker)',
      filled:
        'aria-pressed:bg-(--palette-success-dark) light:aria-pressed:bg-(--palette-success-light)',
      tinted:
        'aria-pressed:text-(--palette-success-lighter) light:aria-pressed:bg-(--palette-success-lighter) light:aria-pressed:text-(--palette-success-darker)',
      bare: 'aria-pressed:text-(--palette-success-light) light:aria-pressed:text-(--palette-success-dark)',
      outlined: 'aria-pressed:inset-ring-success',
    },
    warning: {
      ends: 'aria-pressed:text-(--palette-warning-lightest) light:aria-pressed:text-(--palette-warning-darkest)',
      layered:
        'aria-pressed:bg-(--palette-warning-darkest) light:aria-pressed:bg-(--palette-warning-lightest)',
      raised: 'aria-pressed:bg-(--palette-warning-darker)',
      filled:
        'aria-pressed:bg-(--palette-warning-dark) light:aria-pressed:bg-(--palette-warning-light)',
      tinted:
        'aria-pressed:text-(--palette-warning-lighter) light:aria-pressed:bg-(--palette-warning-lighter) light:aria-pressed:text-(--palette-warning-darker)',
      bare: 'aria-pressed:text-(--palette-warning-light) light:aria-pressed:text-(--palette-warning-dark)',
      outlined: 'aria-pressed:inset-ring-warning',
    },
    error: {
      ends: 'aria-pressed:text-(--palette-error-lightest) light:aria-pressed:text-(--palette-error-darkest)',
      layered:
        'aria-pressed:bg-(--palette-error-darkest) light:aria-pressed:bg-(--palette-error-lightest)',
      raised: 'aria-pressed:bg-(--palette-error-darker)',
      filled: 'aria-pressed:bg-(--palette-error-dark) light:aria-pressed:bg-(--palette-error-light)',
      tinted:
        'aria-pressed:text-(--palette-error-lighter) light:aria-pressed:bg-(--palette-error-lighter) light:aria-pressed:text-(--palette-error-darker)',
      bare: 'aria-pressed:text-(--palette-error-light) light:aria-pressed:text-(--palette-error-dark)',
      outlined: 'aria-pressed:inset-ring-error',
    },
  },
  'aria-pressed-false': {
    every: {
      elevated: 'light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-white)',
      outlined:
        'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring not-[[aria-pressed]:not([aria-pressed=false])]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 not-[[aria-pressed]:not([aria-pressed=false])]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-lightest) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-darkest)',
      layered:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-darkest) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-lightest)',
      raised: 'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-darker)',
      filled:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-dark) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-light)',
      tinted:
        'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-main-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-darker)',
      bare: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-light) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-main-dark)',
      outlined: 'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring-main',
    },
    accent: {
      ends: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-lightest) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-darkest)',
      layered:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-darkest) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-lightest)',
      raised: 'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-darker)',
      filled:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-dark) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-light)',
      tinted:
        'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-accent-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-darker)',
      bare: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-light) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-accent-dark)',
      outlined: 'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring-accent',
    },
    success: {
      ends: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-lightest) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-darkest)',
      layered:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-darkest) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-lightest)',
      raised: 'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-darker)',
      filled:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-dark) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-light)',
      tinted:
        'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-success-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-darker)',
      bare: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-light) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-success-dark)',
      outlined: 'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring-success',
    },
    warning: {
      ends: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-lightest) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-darkest)',
      layered:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-darkest) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-lightest)',
      raised: 'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-darker)',
      filled:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-dark) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-light)',
      tinted:
        'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-warning-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-darker)',
      bare: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-light) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-warning-dark)',
      outlined: 'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring-warning',
    },
    error: {
      ends: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-lightest) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-darkest)',
      layered:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-darkest) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-lightest)',
      raised: 'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-darker)',
      filled:
        'not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-dark) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-light)',
      tinted:
        'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:bg-(--palette-error-lighter) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-darker)',
      bare: 'not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-light) light:not-[[aria-pressed]:not([aria-pressed=false])]:text-(--palette-error-dark)',
      outlined: 'not-[[aria-pressed]:not([aria-pressed=false])]:inset-ring-error',
    },
  },
  'aria-current-true': {
    every: {
      elevated: 'light:aria-[current]:not-aria-[current=false]:bg-(--palette-white)',
      outlined:
        'aria-[current]:not-aria-[current=false]:inset-ring aria-[current]:not-aria-[current=false]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 aria-[current]:not-aria-[current=false]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'aria-[current]:not-aria-[current=false]:text-(--palette-main-lightest) light:aria-[current]:not-aria-[current=false]:text-(--palette-main-darkest)',
      layered:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-main-darkest) light:aria-[current]:not-aria-[current=false]:bg-(--palette-main-lightest)',
      raised: 'aria-[current]:not-aria-[current=false]:bg-(--palette-main-darker)',
      filled:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-main-dark) light:aria-[current]:not-aria-[current=false]:bg-(--palette-main-light)',
      tinted:
        'aria-[current]:not-aria-[current=false]:text-(--palette-main-lighter) light:aria-[current]:not-aria-[current=false]:bg-(--palette-main-lighter) light:aria-[current]:not-aria-[current=false]:text-(--palette-main-darker)',
      bare: 'aria-[current]:not-aria-[current=false]:text-(--palette-main-light) light:aria-[current]:not-aria-[current=false]:text-(--palette-main-dark)',
      outlined: 'aria-[current]:not-aria-[current=false]:inset-ring-main',
    },
    accent: {
      ends: 'aria-[current]:not-aria-[current=false]:text-(--palette-accent-lightest) light:aria-[current]:not-aria-[current=false]:text-(--palette-accent-darkest)',
      layered:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-accent-darkest) light:aria-[current]:not-aria-[current=false]:bg-(--palette-accent-lightest)',
      raised: 'aria-[current]:not-aria-[current=false]:bg-(--palette-accent-darker)',
      filled:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-accent-dark) light:aria-[current]:not-aria-[current=false]:bg-(--palette-accent-light)',
      tinted:
        'aria-[current]:not-aria-[current=false]:text-(--palette-accent-lighter) light:aria-[current]:not-aria-[current=false]:bg-(--palette-accent-lighter) light:aria-[current]:not-aria-[current=false]:text-(--palette-accent-darker)',
      bare: 'aria-[current]:not-aria-[current=false]:text-(--palette-accent-light) light:aria-[current]:not-aria-[current=false]:text-(--palette-accent-dark)',
      outlined: 'aria-[current]:not-aria-[current=false]:inset-ring-accent',
    },
    success: {
      ends: 'aria-[current]:not-aria-[current=false]:text-(--palette-success-lightest) light:aria-[current]:not-aria-[current=false]:text-(--palette-success-darkest)',
      layered:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-success-darkest) light:aria-[current]:not-aria-[current=false]:bg-(--palette-success-lightest)',
      raised: 'aria-[current]:not-aria-[current=false]:bg-(--palette-success-darker)',
      filled:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-success-dark) light:aria-[current]:not-aria-[current=false]:bg-(--palette-success-light)',
      tinted:
        'aria-[current]:not-aria-[current=false]:text-(--palette-success-lighter) light:aria-[current]:not-aria-[current=false]:bg-(--palette-success-lighter) light:aria-[current]:not-aria-[current=false]:text-(--palette-success-darker)',
      bare: 'aria-[current]:not-aria-[current=false]:text-(--palette-success-light) light:aria-[current]:not-aria-[current=false]:text-(--palette-success-dark)',
      outlined: 'aria-[current]:not-aria-[current=false]:inset-ring-success',
    },
    warning: {
      ends: 'aria-[current]:not-aria-[current=false]:text-(--palette-warning-lightest) light:aria-[current]:not-aria-[current=false]:text-(--palette-warning-darkest)',
      layered:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-warning-darkest) light:aria-[current]:not-aria-[current=false]:bg-(--palette-warning-lightest)',
      raised: 'aria-[current]:not-aria-[current=false]:bg-(--palette-warning-darker)',
      filled:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-warning-dark) light:aria-[current]:not-aria-[current=false]:bg-(--palette-warning-light)',
      tinted:
        'aria-[current]:not-aria-[current=false]:text-(--palette-warning-lighter) light:aria-[current]:not-aria-[current=false]:bg-(--palette-warning-lighter) light:aria-[current]:not-aria-[current=false]:text-(--palette-warning-darker)',
      bare: 'aria-[current]:not-aria-[current=false]:text-(--palette-warning-light) light:aria-[current]:not-aria-[current=false]:text-(--palette-warning-dark)',
      outlined: 'aria-[current]:not-aria-[current=false]:inset-ring-warning',
    },
    error: {
      ends: 'aria-[current]:not-aria-[current=false]:text-(--palette-error-lightest) light:aria-[current]:not-aria-[current=false]:text-(--palette-error-darkest)',
      layered:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-error-darkest) light:aria-[current]:not-aria-[current=false]:bg-(--palette-error-lightest)',
      raised: 'aria-[current]:not-aria-[current=false]:bg-(--palette-error-darker)',
      filled:
        'aria-[current]:not-aria-[current=false]:bg-(--palette-error-dark) light:aria-[current]:not-aria-[current=false]:bg-(--palette-error-light)',
      tinted:
        'aria-[current]:not-aria-[current=false]:text-(--palette-error-lighter) light:aria-[current]:not-aria-[current=false]:bg-(--palette-error-lighter) light:aria-[current]:not-aria-[current=false]:text-(--palette-error-darker)',
      bare: 'aria-[current]:not-aria-[current=false]:text-(--palette-error-light) light:aria-[current]:not-aria-[current=false]:text-(--palette-error-dark)',
      outlined: 'aria-[current]:not-aria-[current=false]:inset-ring-error',
    },
  },
  'aria-current-false': {
    every: {
      elevated: 'light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-white)',
      outlined:
        'not-[[aria-current]:not([aria-current=false])]:inset-ring not-[[aria-current]:not([aria-current=false])]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 not-[[aria-current]:not([aria-current=false])]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-lightest) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-darkest)',
      layered:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-darkest) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-lightest)',
      raised: 'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-darker)',
      filled:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-dark) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-light)',
      tinted:
        'not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-lighter) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-main-lighter) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-darker)',
      bare: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-light) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-main-dark)',
      outlined: 'not-[[aria-current]:not([aria-current=false])]:inset-ring-main',
    },
    accent: {
      ends: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-lightest) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-darkest)',
      layered:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-darkest) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-lightest)',
      raised: 'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-darker)',
      filled:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-dark) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-light)',
      tinted:
        'not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-lighter) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-accent-lighter) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-darker)',
      bare: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-light) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-accent-dark)',
      outlined: 'not-[[aria-current]:not([aria-current=false])]:inset-ring-accent',
    },
    success: {
      ends: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-lightest) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-darkest)',
      layered:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-darkest) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-lightest)',
      raised: 'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-darker)',
      filled:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-dark) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-light)',
      tinted:
        'not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-lighter) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-success-lighter) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-darker)',
      bare: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-light) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-success-dark)',
      outlined: 'not-[[aria-current]:not([aria-current=false])]:inset-ring-success',
    },
    warning: {
      ends: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-lightest) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-darkest)',
      layered:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-darkest) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-lightest)',
      raised: 'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-darker)',
      filled:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-dark) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-light)',
      tinted:
        'not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-lighter) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-warning-lighter) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-darker)',
      bare: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-light) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-warning-dark)',
      outlined: 'not-[[aria-current]:not([aria-current=false])]:inset-ring-warning',
    },
    error: {
      ends: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-lightest) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-darkest)',
      layered:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-darkest) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-lightest)',
      raised: 'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-darker)',
      filled:
        'not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-dark) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-light)',
      tinted:
        'not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-lighter) light:not-[[aria-current]:not([aria-current=false])]:bg-(--palette-error-lighter) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-darker)',
      bare: 'not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-light) light:not-[[aria-current]:not([aria-current=false])]:text-(--palette-error-dark)',
      outlined: 'not-[[aria-current]:not([aria-current=false])]:inset-ring-error',
    },
  },
  'aria-checked-true': {
    every: {
      elevated: 'light:aria-checked:bg-(--palette-white)',
      outlined:
        'aria-checked:inset-ring aria-checked:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 aria-checked:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'aria-checked:text-(--palette-main-lightest) light:aria-checked:text-(--palette-main-darkest)',
      layered:
        'aria-checked:bg-(--palette-main-darkest) light:aria-checked:bg-(--palette-main-lightest)',
      raised: 'aria-checked:bg-(--palette-main-darker)',
      filled: 'aria-checked:bg-(--palette-main-dark) light:aria-checked:bg-(--palette-main-light)',
      tinted:
        'aria-checked:text-(--palette-main-lighter) light:aria-checked:bg-(--palette-main-lighter) light:aria-checked:text-(--palette-main-darker)',
      bare: 'aria-checked:text-(--palette-main-light) light:aria-checked:text-(--palette-main-dark)',
      outlined: 'aria-checked:inset-ring-main',
    },
    accent: {
      ends: 'aria-checked:text-(--palette-accent-lightest) light:aria-checked:text-(--palette-accent-darkest)',
      layered:
        'aria-checked:bg-(--palette-accent-darkest) light:aria-checked:bg-(--palette-accent-lightest)',
      raised: 'aria-checked:bg-(--palette-accent-darker)',
      filled: 'aria-checked:bg-(--palette-accent-dark) light:aria-checked:bg-(--palette-accent-light)',
      tinted:
        'aria-checked:text-(--palette-accent-lighter) light:aria-checked:bg-(--palette-accent-lighter) light:aria-checked:text-(--palette-accent-darker)',
      bare: 'aria-checked:text-(--palette-accent-light) light:aria-checked:text-(--palette-accent-dark)',
      outlined: 'aria-checked:inset-ring-accent',
    },
    success: {
      ends: 'aria-checked:text-(--palette-success-lightest) light:aria-checked:text-(--palette-success-darkest)',
      layered:
        'aria-checked:bg-(--palette-success-darkest) light:aria-checked:bg-(--palette-success-lightest)',
      raised: 'aria-checked:bg-(--palette-success-darker)',
      filled:
        'aria-checked:bg-(--palette-success-dark) light:aria-checked:bg-(--palette-success-light)',
      tinted:
        'aria-checked:text-(--palette-success-lighter) light:aria-checked:bg-(--palette-success-lighter) light:aria-checked:text-(--palette-success-darker)',
      bare: 'aria-checked:text-(--palette-success-light) light:aria-checked:text-(--palette-success-dark)',
      outlined: 'aria-checked:inset-ring-success',
    },
    warning: {
      ends: 'aria-checked:text-(--palette-warning-lightest) light:aria-checked:text-(--palette-warning-darkest)',
      layered:
        'aria-checked:bg-(--palette-warning-darkest) light:aria-checked:bg-(--palette-warning-lightest)',
      raised: 'aria-checked:bg-(--palette-warning-darker)',
      filled:
        'aria-checked:bg-(--palette-warning-dark) light:aria-checked:bg-(--palette-warning-light)',
      tinted:
        'aria-checked:text-(--palette-warning-lighter) light:aria-checked:bg-(--palette-warning-lighter) light:aria-checked:text-(--palette-warning-darker)',
      bare: 'aria-checked:text-(--palette-warning-light) light:aria-checked:text-(--palette-warning-dark)',
      outlined: 'aria-checked:inset-ring-warning',
    },
    error: {
      ends: 'aria-checked:text-(--palette-error-lightest) light:aria-checked:text-(--palette-error-darkest)',
      layered:
        'aria-checked:bg-(--palette-error-darkest) light:aria-checked:bg-(--palette-error-lightest)',
      raised: 'aria-checked:bg-(--palette-error-darker)',
      filled: 'aria-checked:bg-(--palette-error-dark) light:aria-checked:bg-(--palette-error-light)',
      tinted:
        'aria-checked:text-(--palette-error-lighter) light:aria-checked:bg-(--palette-error-lighter) light:aria-checked:text-(--palette-error-darker)',
      bare: 'aria-checked:text-(--palette-error-light) light:aria-checked:text-(--palette-error-dark)',
      outlined: 'aria-checked:inset-ring-error',
    },
  },
  'aria-checked-false': {
    every: {
      elevated: 'light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-white)',
      outlined:
        'not-[[aria-checked]:not([aria-checked=false])]:inset-ring not-[[aria-checked]:not([aria-checked=false])]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 not-[[aria-checked]:not([aria-checked=false])]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-lightest) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-darkest)',
      layered:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-darkest) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-lightest)',
      raised: 'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-darker)',
      filled:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-dark) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-light)',
      tinted:
        'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-main-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-darker)',
      bare: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-light) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-main-dark)',
      outlined: 'not-[[aria-checked]:not([aria-checked=false])]:inset-ring-main',
    },
    accent: {
      ends: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-lightest) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-darkest)',
      layered:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-darkest) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-lightest)',
      raised: 'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-darker)',
      filled:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-dark) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-light)',
      tinted:
        'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-accent-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-darker)',
      bare: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-light) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-accent-dark)',
      outlined: 'not-[[aria-checked]:not([aria-checked=false])]:inset-ring-accent',
    },
    success: {
      ends: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-lightest) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-darkest)',
      layered:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-darkest) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-lightest)',
      raised: 'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-darker)',
      filled:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-dark) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-light)',
      tinted:
        'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-success-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-darker)',
      bare: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-light) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-success-dark)',
      outlined: 'not-[[aria-checked]:not([aria-checked=false])]:inset-ring-success',
    },
    warning: {
      ends: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-lightest) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-darkest)',
      layered:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-darkest) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-lightest)',
      raised: 'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-darker)',
      filled:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-dark) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-light)',
      tinted:
        'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-warning-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-darker)',
      bare: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-light) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-warning-dark)',
      outlined: 'not-[[aria-checked]:not([aria-checked=false])]:inset-ring-warning',
    },
    error: {
      ends: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-lightest) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-darkest)',
      layered:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-darkest) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-lightest)',
      raised: 'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-darker)',
      filled:
        'not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-dark) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-light)',
      tinted:
        'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:bg-(--palette-error-lighter) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-darker)',
      bare: 'not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-light) light:not-[[aria-checked]:not([aria-checked=false])]:text-(--palette-error-dark)',
      outlined: 'not-[[aria-checked]:not([aria-checked=false])]:inset-ring-error',
    },
  },
  'aria-expanded-true': {
    every: {
      elevated: 'light:aria-expanded:bg-(--palette-white)',
      outlined:
        'aria-expanded:inset-ring aria-expanded:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 aria-expanded:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'aria-expanded:text-(--palette-main-lightest) light:aria-expanded:text-(--palette-main-darkest)',
      layered:
        'aria-expanded:bg-(--palette-main-darkest) light:aria-expanded:bg-(--palette-main-lightest)',
      raised: 'aria-expanded:bg-(--palette-main-darker)',
      filled: 'aria-expanded:bg-(--palette-main-dark) light:aria-expanded:bg-(--palette-main-light)',
      tinted:
        'aria-expanded:text-(--palette-main-lighter) light:aria-expanded:bg-(--palette-main-lighter) light:aria-expanded:text-(--palette-main-darker)',
      bare: 'aria-expanded:text-(--palette-main-light) light:aria-expanded:text-(--palette-main-dark)',
      outlined: 'aria-expanded:inset-ring-main',
    },
    accent: {
      ends: 'aria-expanded:text-(--palette-accent-lightest) light:aria-expanded:text-(--palette-accent-darkest)',
      layered:
        'aria-expanded:bg-(--palette-accent-darkest) light:aria-expanded:bg-(--palette-accent-lightest)',
      raised: 'aria-expanded:bg-(--palette-accent-darker)',
      filled:
        'aria-expanded:bg-(--palette-accent-dark) light:aria-expanded:bg-(--palette-accent-light)',
      tinted:
        'aria-expanded:text-(--palette-accent-lighter) light:aria-expanded:bg-(--palette-accent-lighter) light:aria-expanded:text-(--palette-accent-darker)',
      bare: 'aria-expanded:text-(--palette-accent-light) light:aria-expanded:text-(--palette-accent-dark)',
      outlined: 'aria-expanded:inset-ring-accent',
    },
    success: {
      ends: 'aria-expanded:text-(--palette-success-lightest) light:aria-expanded:text-(--palette-success-darkest)',
      layered:
        'aria-expanded:bg-(--palette-success-darkest) light:aria-expanded:bg-(--palette-success-lightest)',
      raised: 'aria-expanded:bg-(--palette-success-darker)',
      filled:
        'aria-expanded:bg-(--palette-success-dark) light:aria-expanded:bg-(--palette-success-light)',
      tinted:
        'aria-expanded:text-(--palette-success-lighter) light:aria-expanded:bg-(--palette-success-lighter) light:aria-expanded:text-(--palette-success-darker)',
      bare: 'aria-expanded:text-(--palette-success-light) light:aria-expanded:text-(--palette-success-dark)',
      outlined: 'aria-expanded:inset-ring-success',
    },
    warning: {
      ends: 'aria-expanded:text-(--palette-warning-lightest) light:aria-expanded:text-(--palette-warning-darkest)',
      layered:
        'aria-expanded:bg-(--palette-warning-darkest) light:aria-expanded:bg-(--palette-warning-lightest)',
      raised: 'aria-expanded:bg-(--palette-warning-darker)',
      filled:
        'aria-expanded:bg-(--palette-warning-dark) light:aria-expanded:bg-(--palette-warning-light)',
      tinted:
        'aria-expanded:text-(--palette-warning-lighter) light:aria-expanded:bg-(--palette-warning-lighter) light:aria-expanded:text-(--palette-warning-darker)',
      bare: 'aria-expanded:text-(--palette-warning-light) light:aria-expanded:text-(--palette-warning-dark)',
      outlined: 'aria-expanded:inset-ring-warning',
    },
    error: {
      ends: 'aria-expanded:text-(--palette-error-lightest) light:aria-expanded:text-(--palette-error-darkest)',
      layered:
        'aria-expanded:bg-(--palette-error-darkest) light:aria-expanded:bg-(--palette-error-lightest)',
      raised: 'aria-expanded:bg-(--palette-error-darker)',
      filled: 'aria-expanded:bg-(--palette-error-dark) light:aria-expanded:bg-(--palette-error-light)',
      tinted:
        'aria-expanded:text-(--palette-error-lighter) light:aria-expanded:bg-(--palette-error-lighter) light:aria-expanded:text-(--palette-error-darker)',
      bare: 'aria-expanded:text-(--palette-error-light) light:aria-expanded:text-(--palette-error-dark)',
      outlined: 'aria-expanded:inset-ring-error',
    },
  },
  'aria-expanded-false': {
    every: {
      elevated: 'light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-white)',
      outlined:
        'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring not-[[aria-expanded]:not([aria-expanded=false])]:forced-colors:not-focus-visible:not-has-focus-visible:outline-1 not-[[aria-expanded]:not([aria-expanded=false])]:forced-colors:not-focus-visible:not-has-focus-visible:-outline-offset-1',
    },
    main: {
      ends: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-lightest) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-darkest)',
      layered:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-darkest) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-lightest)',
      raised: 'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-darker)',
      filled:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-dark) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-light)',
      tinted:
        'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-main-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-darker)',
      bare: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-light) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-main-dark)',
      outlined: 'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring-main',
    },
    accent: {
      ends: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-lightest) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-darkest)',
      layered:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-darkest) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-lightest)',
      raised: 'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-darker)',
      filled:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-dark) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-light)',
      tinted:
        'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-accent-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-darker)',
      bare: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-light) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-accent-dark)',
      outlined: 'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring-accent',
    },
    success: {
      ends: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-lightest) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-darkest)',
      layered:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-darkest) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-lightest)',
      raised: 'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-darker)',
      filled:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-dark) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-light)',
      tinted:
        'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-success-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-darker)',
      bare: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-light) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-success-dark)',
      outlined: 'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring-success',
    },
    warning: {
      ends: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-lightest) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-darkest)',
      layered:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-darkest) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-lightest)',
      raised: 'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-darker)',
      filled:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-dark) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-light)',
      tinted:
        'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-warning-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-darker)',
      bare: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-light) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-warning-dark)',
      outlined: 'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring-warning',
    },
    error: {
      ends: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-lightest) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-darkest)',
      layered:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-darkest) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-lightest)',
      raised: 'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-darker)',
      filled:
        'not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-dark) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-light)',
      tinted:
        'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:bg-(--palette-error-lighter) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-darker)',
      bare: 'not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-light) light:not-[[aria-expanded]:not([aria-expanded=false])]:text-(--palette-error-dark)',
      outlined: 'not-[[aria-expanded]:not([aria-expanded=false])]:inset-ring-error',
    },
  },
}
export type PaletteState = keyof typeof PALETTE_STATES
