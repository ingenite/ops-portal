# Web conventions

Naming and test layout for `src/OpsPortal.Web`. Prettier handles formatting.

When a case isn't covered here, check these in order:

1. [React documentation](https://react.dev/learn)
2. [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html#naming), naming section only
3. [Airbnb React Style Guide](https://github.com/airbnb/javascript/tree/master/react), except where it predates TypeScript or current React

## Files

| File | Case | Example |
|---|---|---|
| Component | PascalCase | `WorkItemsList.tsx` |
| Component test | Same name as the component | `WorkItemsList.test.tsx` |
| Model | PascalCase | `WorkItem.ts` |
| Everything else | camelCase | `workItemsApi.ts` |

- **Name a component or model file after its main export.** You can find the file from the name used in code.
- **A small component used by only one other component can share its file.** They are read and changed together. Move it to its own file when something else needs it.

## Components

- **Use PascalCase.** JSX treats a lowercase tag as an HTML element.
- **End the name with `View` if the component fetches its own data and handles loading and errors.** The name shows where the request happens. Other components get their data through props.

## Types

- **Use PascalCase.** It separates types from variables, which are camelCase.
- **Don't start interface names with `I`.** This differs from C#. TypeScript already knows it's an interface.
- **Name a component's props type `<Component>Props`**, such as `WorkItemsListProps`.
- **Use plural names for collections and singular names for one item.** `WorkItem[]` is `workItems`; one of them is `workItem`.
- **Keep the API's name for types that match an API contract**, such as `ApplicationListRow`. The same name can then be searched in both projects.

## Variables, props, and state

- **Use camelCase, including `const` values inside functions.** `CONSTANT_CASE` is only for fixed values at the top of a file, such as `MAX_TITLE_LENGTH`.
- **Match the variable to its type.** An `ApplicationsState` is `applicationsState`.
- **Keep the same name when passing a value through props.** One name can be followed from parent to child.
- **Name state for what it holds, as `[value, setValue]`.** A name like `state` says nothing once there are two of them.
- **Start booleans with `is` or `has`**, such as `isLoading`. They read as a yes/no question.

## Event handlers

- **Props start with `on`; the functions that handle them start with `handle`.** This is React's convention.
- **Use the same event name for both.** `onStatusChange` pairs with `handleStatusChange`. A parent can add what it acts on, such as `handleDeleteWorkItem` for `onDelete`.
- **Name the event object `e`.** React's documentation uses it.

## Abbreviations

- **Use whole words.** Short names save typing once but have to be decoded on every read.
- **A short name is fine when it's only used within 10 lines of its declaration.** The meaning is still on screen.
- **`e`, `id`, and `url` are always fine.** Everyone knows them.
- **Treat abbreviations as words when casing**: `applicationId`, not `applicationID`.

## Tests

- **Name the `describe` block after the component, and start each `it` with a present-tense verb.** `it("shows an error when the request fails")` reads as a sentence.
- **Put a blank line between arrange, act, and assert.** Rendering is part of arrange unless it's the action being tested.
- **Name the result of `userEvent.setup()` `user`, and call it before `render`.** Testing Library recommends this order.

### Test data

| Kind | Name | Example |
|---|---|---|
| Function that builds an object | `build<Type>` | `buildWorkItem()` |
| Fixed values | `test<Name>` | `testApplications` |
| Vitest mock of a prop | Same name as the prop | `onDelete` |

- **Don't use `create` for test data.** `createWorkItem` is already the API call.
- **Use "mock" only for `vi.fn()` and `vi.mock()`.** A mock replaces code; test data is only values.
