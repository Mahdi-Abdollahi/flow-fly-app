import z from "zod";
import { AgentTriggerSettings } from "../triggers/trigger";
import { SampleDataSettingsObjectSchema } from "../flows/sample-data";
import { agentType, PackageType, VersionType } from "../piece-agents/agent";

export enum ActionType {
  CODE = "CODE",
  AGENT = "AGENT",
  LOOP_ON_ITEMS = "LOOP_ON_ITEMS",
  BRANCH = "BRANCH",
  ROUTER = "ROUTER",
}

export enum RouterExecutionType {
  EXECUTE_ALL_MATCH = "EXECUTE_ALL_MATCH",
  EXECUTE_FIRST_MATCH = "EXECUTE_FIRST_MATCH",
}

export enum BranchExecutionType {
  FALLBACK = "FALLBACK",
  CONDITION = "CONDITION",
}

const commonActionPropsObject = z.object({
  name: z.string(),
  valid: z.boolean(),
  displayName: z.string(),
});

export const ActionErrorHandlingOptions = z.optional(
  z.object({
    continueOnFailure: z.optional(
      z.object({
        value: z.boolean(),
      })
    ),
    retryOnFailure: z.optional(
      z.object({
        value: z.boolean(),
      })
    ),
    hideInConversation: z.optional(
      z.object({
        value: z.boolean(),
      })
    ),
  })
);
export type ActionErrorHandlingOptions = z.infer<
  typeof ActionErrorHandlingOptions
>;

export const SourceCode = z.object({
  packageJson: z.string({}),
  code: z.string({}),
});

export type SourceCode = z.infer<typeof SourceCode>;

export const CodeActionSettings = z.object({
  sourceCode: SourceCode,
  input: z.record(z.string({}), z.any()),
  inputUiInfo: z.optional(SampleDataSettingsObjectSchema),
  errorHandlingOptions: ActionErrorHandlingOptions,
});

export type CodeActionSettings = z.infer<typeof CodeActionSettings>;

export const CodeActionSchema = z.intersection(
  commonActionPropsObject,
  z.object({
    type: z.literal(ActionType.CODE),
    settings: CodeActionSettings,
  })
);

// Agent Action
export const AgentActionSettings = z.object({
  packageType: z.enum(PackageType),
  agentType: z.enum(agentType),
  agentName: z.string({}),
  agentVersion: VersionType,
  actionName: z.optional(z.string({})),
  input: z.record(z.string({}), z.any()),
  inputUiInfo: SampleDataSettingsObjectSchema,
  errorHandlingOptions: ActionErrorHandlingOptions,
});

export type AgentActionSettings = z.infer<typeof AgentActionSettings>;

export const AgentActionSchema = z.intersection(
  commonActionPropsObject,
  z.object({
    type: z.literal(ActionType.AGENT),
    settings: AgentActionSettings,
  })
);

// Loop Items
export const LoopOnItemsActionSettingsWithValidation = z.object({
  items: z.string().min(1),
  inputUiInfo: SampleDataSettingsObjectSchema,
});
export type LoopOnItemsActionSettingsWithValidation = z.infer<
  typeof LoopOnItemsActionSettingsWithValidation
>;

export const LoopOnItemsActionSettings = z.object({
  items: z.string(),
  inputUiInfo: SampleDataSettingsObjectSchema,
});

export type LoopOnItemsActionSettings = z.infer<
  typeof LoopOnItemsActionSettings
>;

export const LoopOnItemsActionSchema = z.intersection(
  commonActionPropsObject,
  z.object({
    type: z.literal(ActionType.LOOP_ON_ITEMS),
    settings: LoopOnItemsActionSettings,
  })
);

export enum BranchOperator {
  TEXT_CONTAINS = "TEXT_CONTAINS",
  TEXT_CONTAINS_ANY_OF = "TEXT_CONTAINS_ANY_OF",
  TEXT_DOES_NOT_CONTAIN = "TEXT_DOES_NOT_CONTAIN",
  TEXT_EXACTLY_MATCHES = "TEXT_EXACTLY_MATCHES",
  TEXT_DOES_NOT_EXACTLY_MATCH = "TEXT_DOES_NOT_EXACTLY_MATCH",
  TEXT_STARTS_WITH = "TEXT_START_WITH",
  TEXT_DOES_NOT_START_WITH = "TEXT_DOES_NOT_START_WITH",
  TEXT_ENDS_WITH = "TEXT_ENDS_WITH",
  TEXT_DOES_NOT_END_WITH = "TEXT_DOES_NOT_END_WITH",
  NUMBER_IS_GREATER_THAN = "NUMBER_IS_GREATER_THAN",
  NUMBER_IS_LESS_THAN = "NUMBER_IS_LESS_THAN",
  NUMBER_IS_EQUAL_TO = "NUMBER_IS_EQUAL_TO",
  BOOLEAN_IS_TRUE = "BOOLEAN_IS_TRUE",
  BOOLEAN_IS_FALSE = "BOOLEAN_IS_FALSE",
  EXISTS = "EXISTS",
  DOES_NOT_EXIST = "DOES_NOT_EXIST",
  EXISTS_AND_IS_NOT_EMPTY = "EXISTS_AND_IS_NOT_EMPTY",
  DOES_NOT_EXIST_OR_IS_EMPTY = "DOES_NOT_EXIST_OR_IS_EMPTY",
}

export const singleValueConditions = [
  BranchOperator.EXISTS,
  BranchOperator.DOES_NOT_EXIST,
  BranchOperator.BOOLEAN_IS_TRUE,
  BranchOperator.BOOLEAN_IS_FALSE,
  BranchOperator.EXISTS_AND_IS_NOT_EMPTY,
  BranchOperator.DOES_NOT_EXIST_OR_IS_EMPTY,
];

export const textConditions = [
  BranchOperator.TEXT_CONTAINS,
  BranchOperator.TEXT_DOES_NOT_CONTAIN,
  BranchOperator.TEXT_EXACTLY_MATCHES,
  BranchOperator.TEXT_DOES_NOT_EXACTLY_MATCH,
  BranchOperator.TEXT_STARTS_WITH,
  BranchOperator.TEXT_DOES_NOT_START_WITH,
  BranchOperator.TEXT_ENDS_WITH,
  BranchOperator.TEXT_DOES_NOT_END_WITH,
];

const BranchConditionValid = (addMinLength: boolean) =>
  z.union([
    z.object({
      firstValue: addMinLength ? z.string().min(1) : z.string(),
      secondValue: addMinLength ? z.string().min(1) : z.string(),
      caseSensitive: z.optional(z.boolean()),
      operator: z.optional(
        z.union([
          z.literal(BranchOperator.TEXT_CONTAINS),
          z.literal(BranchOperator.TEXT_CONTAINS_ANY_OF),
          z.literal(BranchOperator.TEXT_DOES_NOT_CONTAIN),
          z.literal(BranchOperator.TEXT_EXACTLY_MATCHES),
          z.literal(BranchOperator.TEXT_DOES_NOT_EXACTLY_MATCH),
          z.literal(BranchOperator.TEXT_STARTS_WITH),
          z.literal(BranchOperator.TEXT_DOES_NOT_START_WITH),
          z.literal(BranchOperator.TEXT_ENDS_WITH),
          z.literal(BranchOperator.TEXT_DOES_NOT_END_WITH),
        ])
      ),
    }),
    z.object({
      firstValue: addMinLength ? z.string().min(1) : z.string(),
      secondValue: addMinLength ? z.string().min(1) : z.string(),
      operator: z.optional(
        z.union([
          z.literal(BranchOperator.NUMBER_IS_GREATER_THAN),
          z.literal(BranchOperator.NUMBER_IS_LESS_THAN),
          z.literal(BranchOperator.NUMBER_IS_EQUAL_TO),
        ])
      ),
    }),
    z.object({
      firstValue: addMinLength ? z.string().min(1) : z.string(),
      operator: z.optional(
        z.union([
          z.literal(BranchOperator.EXISTS),
          z.literal(BranchOperator.DOES_NOT_EXIST),
          z.literal(BranchOperator.DOES_NOT_EXIST_OR_IS_EMPTY),
          z.literal(BranchOperator.EXISTS_AND_IS_NOT_EMPTY),
          z.literal(BranchOperator.BOOLEAN_IS_TRUE),
          z.literal(BranchOperator.BOOLEAN_IS_FALSE),
        ])
      ),
    }),
  ]);

export const BranchActionSettingsWithValidation = z.object({
  conditions: z.array(z.array(BranchConditionValid(true))),
  inputUiInfo: SampleDataSettingsObjectSchema,
});

export const ValidBranchCondition = BranchConditionValid(true);
export type ValidBranchCondition = z.infer<typeof ValidBranchCondition>;

export const BranchCondition = BranchConditionValid(false);
export type BranchCondition = z.infer<typeof BranchCondition>;

export const BranchActionSettings = z.object({
  conditions: z.array(z.array(BranchConditionValid(false))),
  inputUiInfo: SampleDataSettingsObjectSchema,
});
export type BranchActionSettings = z.infer<typeof BranchActionSettings>;

export const RouterActionSettings = z.object({
  branches: z.array(
    z.union([
      z.object({
        conditions: z.array(z.array(BranchConditionValid(false))),
        branchType: z.literal(BranchExecutionType.CONDITION),
        branchName: z.string(),
      }),
      z.object({
        branchType: z.literal(BranchExecutionType.FALLBACK),
        branchName: z.string(),
      }),
    ])
  ),
  executionType: z.enum(RouterExecutionType),
  inputUiInfo: SampleDataSettingsObjectSchema,
});
export type RouterActionSettings = z.infer<typeof RouterActionSettings>;

export const RouterBranchesSchema = (addMinLength: boolean) =>
  z.array(
    z.union([
      z.object({
        conditions: z.array(z.array(BranchConditionValid(addMinLength))),
        branchType: z.literal(BranchExecutionType.CONDITION),
        branchName: z.string(),
      }),
      z.object({
        branchType: z.literal(BranchExecutionType.FALLBACK),
        branchName: z.string(),
      }),
    ])
  );

export const RouterActionSettingsWithValidation = z.object({
  branches: RouterBranchesSchema(true),
  executionType: z.enum(RouterExecutionType),
  inputUiInfo: SampleDataSettingsObjectSchema,
});

export type RouterActionSettingsWithValidation = z.infer<
  typeof RouterActionSettingsWithValidation
>;

export const RouterActionSettingsWithoutInputUiInfo = z.object({
  branches: z.array(
    z.union([
      z.object({
        conditions: z.array(z.array(BranchConditionValid(false))),
        branchType: z.literal(BranchExecutionType.CONDITION),
        branchName: z.string(),
      }),
      z.object({
        branchType: z.literal(BranchExecutionType.FALLBACK),
        branchName: z.string(),
      }),
    ])
  ),
  executionType: z.enum(RouterExecutionType),
});
export type RouterActionSettingsWithoutInputUiInfo = z.infer<
  typeof RouterActionSettingsWithoutInputUiInfo
>;

export const BranchActionSchema = z.intersection(
  commonActionPropsObject,
  z.object({
    type: z.literal(ActionType.BRANCH),
    settings: BranchActionSettings,
  })
);

export const Action: z.ZodType<unknown> = z.lazy(() =>
  z.union([
    z.intersection(
      CodeActionSchema,
      z.object({
        nextAction: z.optional(Action),
      })
    ),
    z.intersection(
      AgentActionSchema,
      z.object({
        nextAction: z.optional(Action),
      })
    ),
    z.intersection(
      LoopOnItemsActionSchema,
      z.object({
        nextAction: z.optional(Action),
        firstLoopAction: z.optional(Action),
      })
    ),
    z.intersection(
      BranchActionSchema,
      z.object({
        nextAction: z.optional(Action),
        onSuccessAction: z.optional(Action),
        onFailureAction: z.optional(Action),
      })
    ),
    z.intersection(
      z.intersection(
        commonActionPropsObject,
        z.object({
          type: z.literal(ActionType.ROUTER),
          settings: RouterActionSettings,
        })
      ),
      z.object({
        nextAction: z.optional(Action),
        children: z.array(z.union([Action, z.null()])),
      })
    ),
  ])
);

export const Action1: z.ZodType<unknown> = z.lazy(() =>
  z.union([
    z.intersection(
      CodeActionSchema,
      z.object({
        nextAction: z.optional(Action1),
      })
    ),
    z.intersection(
      AgentActionSchema,
      z.object({
        nextAction: z.optional(Action1),
      })
    ),
    z.intersection(
      LoopOnItemsActionSchema,
      z.object({
        nextAction: z.optional(Action1),
        firstLoopAction: z.optional(Action1),
      })
    ),
    z.intersection(
      BranchActionSchema,
      z.object({
        nextAction: z.optional(Action1),
        onSuccessAction: z.optional(Action1),
        onFailureAction: z.optional(Action1),
      })
    ),
    z.intersection(
      z.intersection(
        commonActionPropsObject,
        z.object({
          type: z.literal(ActionType.ROUTER),
          settings: RouterActionSettings,
        })
      ),
      z.object({
        nextAction: z.optional(Action1),
        children: z.array(z.union([Action1, z.null()])),
      })
    ),
  ])
);

export const Action2: z.ZodType<unknown> = z.lazy(() =>
  z.union([
    z.intersection(
      CodeActionSchema,
      z.object({
        nextAction: z.optional(Action2),
      })
    ),
    z.intersection(
      AgentActionSchema,
      z.object({
        nextAction: z.optional(Action2),
      })
    ),
    z.intersection(
      LoopOnItemsActionSchema,
      z.object({
        nextAction: z.optional(Action2),
        firstLoopAction: z.optional(Action2),
      })
    ),
    z.intersection(
      BranchActionSchema,
      z.object({
        nextAction: z.optional(Action2),
        onSuccessAction: z.optional(Action2),
        onFailureAction: z.optional(Action2),
      })
    ),
    z.intersection(
      z.intersection(
        commonActionPropsObject,
        z.object({
          type: z.literal(ActionType.ROUTER),
          settings: RouterActionSettings,
        })
      ),
      z.object({
        nextAction: z.optional(Action2),
        children: z.array(z.union([Action2, z.null()])),
      })
    ),
  ])
);

export const TypeLessAction = z.union([
  z.intersection(
    CodeActionSchema,
    z.object({
      nextAction: z.any(),
    })
  ),
  z.intersection(
    AgentActionSchema,
    z.object({
      nextAction: z.any(),
    })
  ),
  z.intersection(
    z.intersection(
      commonActionPropsObject,
      z.object({
        type: z.literal(ActionType.ROUTER),
        settings: z.any(),
      })
    ),
    z.object({
      nextAction: z.any(),
      children: z.array(z.any()),
    })
  ),
]);

export const RouterActionSchema = z.intersection(
  commonActionPropsObject,
  z.object({
    type: z.literal(ActionType.ROUTER),
    settings: RouterActionSettings,
  })
);

export const SingleActionSchema = z.union([
  CodeActionSchema,
  AgentActionSchema,
  LoopOnItemsActionSchema,
  BranchActionSchema,
  RouterActionSchema,
]);
export type Action = z.infer<typeof Action>;

export type BranchAction = z.infer<typeof BranchActionSchema> & {
  nextAction?: Action;
  onFailureAction?: Action;
  onSuccessAction?: Action;
};

export type RouterAction = z.infer<typeof RouterActionSchema> & {
  nextAction?: Action;
  children: (Action | null)[];
};

export type LoopOnItemsAction = z.infer<typeof LoopOnItemsActionSchema> & {
  nextAction?: Action;
  firstLoopAction?: Action;
};

export type AgentAction = z.infer<typeof AgentActionSchema> & {
  nextAction?: Action;
};

export type CodeAction = z.infer<typeof CodeActionSchema> & {
  nextAction?: Action;
};

export type StepSettings =
  | CodeActionSettings
  | AgentActionSettings
  | AgentTriggerSettings
  | BranchActionSettings
  | LoopOnItemsActionSettings
  | RouterActionSettings;

export const emptyCondition: ValidBranchCondition = {
  firstValue: "",
  secondValue: "",
  operator: BranchOperator.TEXT_CONTAINS,
  caseSensitive: false,
};
