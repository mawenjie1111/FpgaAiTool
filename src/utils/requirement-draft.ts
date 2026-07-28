import type {
  FPGARequirementDraft,
  GatedSignalDraft,
  InterfaceSignalDraft,
  IpUsageDraft,
  ParameterDraft,
  VerificationScenarioDraft,
} from '../types'

type PathSegment = string | number

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parsePath(path: string): PathSegment[] {
  return path.split('.').map((segment) => {
    const index = Number(segment)

    return Number.isInteger(index) && String(index) === segment ? index : segment
  })
}

function cloneList<T extends Record<string, unknown>>(items: T[] | undefined): T[] {
  return Array.isArray(items) ? items.map((item) => ({ ...item })) : []
}

export function getValueAtPath(source: unknown, path: string): unknown {
  if (!path) {
    return source
  }

  return parsePath(path).reduce<unknown>((current, segment) => {
    if (current == null) {
      return undefined
    }

    if (typeof segment === 'number') {
      return Array.isArray(current) ? current[segment] : undefined
    }

    return isRecord(current) ? current[segment] : undefined
  }, source)
}

export function setValueAtPath(target: Record<string, unknown>, path: string, value: unknown): void {
  const segments = parsePath(path)

  if (segments.length === 0) {
    return
  }

  let current: unknown = target

  for (let index = 0; index < segments.length - 1; index += 1) {
    const segment = segments[index]
    const nextSegment = segments[index + 1]

    if (typeof segment === 'number') {
      if (!Array.isArray(current)) {
        return
      }

      if (current[segment] == null || typeof current[segment] !== 'object') {
        current[segment] = typeof nextSegment === 'number' ? [] : {}
      }

      current = current[segment]
      continue
    }

    if (!isRecord(current)) {
      return
    }

    if (current[segment] == null || typeof current[segment] !== 'object') {
      current[segment] = typeof nextSegment === 'number' ? [] : {}
    }

    current = current[segment]
  }

  const lastSegment = segments.at(-1)

  if (typeof lastSegment === 'number') {
    if (Array.isArray(current)) {
      current[lastSegment] = value
    }

    return
  }

  if (isRecord(current)) {
    current[lastSegment] = value
  }
}

export function ensureArrayAtPath(target: Record<string, unknown>, path: string): unknown[] {
  const existing = getValueAtPath(target, path)

  if (Array.isArray(existing)) {
    return existing
  }

  setValueAtPath(target, path, [])

  return (getValueAtPath(target, path) as unknown[]) ?? []
}

export function addArrayItemAtPath(
  target: Record<string, unknown>,
  path: string,
  initialValue: Record<string, unknown> = {},
): void {
  const items = ensureArrayAtPath(target, path)
  items.push(initialValue)
}

export function removeArrayItemAtPath(target: Record<string, unknown>, path: string, index: number): void {
  const items = getValueAtPath(target, path)

  if (!Array.isArray(items)) {
    return
  }

  items.splice(index, 1)
}

export function normalizeRequirementDraft(source?: FPGARequirementDraft | null): FPGARequirementDraft {
  const signals = normalizeSignals(
    source?.interfaces?.signals ?? source?.interfaces?.ports ?? [],
    source?.interfaces?.gatedSignal,
  )
  const parameters = cloneList<ParameterDraft>(source?.parameters?.items)
  const verificationScenarios = cloneList<VerificationScenarioDraft>(source?.verification?.scenarios)
  const ipUsageItems = cloneList<IpUsageDraft>(source?.ipUsage?.items)

  return {
    meta: {
      schemaVersion: 'v1',
      status: 'draft',
      documentTitle: '',
      author: '',
      ...(source?.meta ?? {}),
    },
    basic: {
      moduleName: '',
      title: source?.basic?.title ?? '',
      summary: '',
      description: '',
      ...(source?.basic ?? {}),
    },
    platform: {
      device: '',
      targetFrequencyMHz: 100,
      ...(source?.platform ?? {}),
    },
    interfaces: {
      clocking: {
        primaryClock: {
          name: '',
          frequencyMHz: 100,
          logicConstraint: '',
          ...(source?.interfaces?.clocking?.primaryClock ?? {}),
        },
        referenceClock: {
          name: '',
          description: '',
          ...(source?.interfaces?.clocking?.referenceClock ?? {}),
        },
      },
      reset: {
        name: '',
        ...(source?.interfaces?.reset ?? {}),
      },
      signals,
    },
    parameters: {
      items: parameters,
    },
    behavior: {
      overview: '',
      ...(source?.behavior ?? {}),
    },
    performance: {
      ...(source?.performance ?? {}),
    },
    verification: {
      testbenchRequired: true,
      ...(source?.verification ?? {}),
      scenarios: verificationScenarios,
    },
    ipUsage: {
      enabled: false,
      ...(source?.ipUsage ?? {}),
      items: ipUsageItems,
    },
    generation: {
      generateTestbench: true,
      outputDocumentFormat: 'markdown',
      ...(source?.generation ?? {}),
    },
  }
}

export function createInitialRequirementDraft(): FPGARequirementDraft {
  return normalizeRequirementDraft()
}

function normalizeSignals(
  sourceSignals: InterfaceSignalDraft[] | undefined,
  legacyGatedSignal?: GatedSignalDraft,
): InterfaceSignalDraft[] {
  const signals = cloneList<InterfaceSignalDraft>(sourceSignals)

  if (!legacyGatedSignal?.name) {
    return signals
  }

  const gatedMetadata: Partial<InterfaceSignalDraft> = {
    isGated: true,
    gatedActiveLevel: legacyGatedSignal.activeLevel,
    gatedDescription: legacyGatedSignal.purpose,
  }
  const matchingSignal = signals.find((signal) => signal.name === legacyGatedSignal.name)

  if (matchingSignal) {
    Object.assign(matchingSignal, gatedMetadata)
    return signals
  }

  signals.push({
    name: legacyGatedSignal.name,
    description: legacyGatedSignal.purpose,
    ...gatedMetadata,
  })

  return signals
}
