"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Command as CommandPrimitive } from "cmdk";
import { CaretDownIcon } from "@radix-ui/react-icons";
import { cn } from "@/utils";
import BaseInput from "./atoms/base-input";

type AutoCompleteProps = React.PropsWithChildren<
  React.ComponentProps<typeof BaseInput> & {
    onValueChange: (value: string) => void;
    helperText?: string;
    removeItemsDefaultStyles?: boolean;
    shouldFilter?: React.ComponentProps<
      typeof CommandPrimitive
    >["shouldFilter"];
    // TODO: Probably we're going to need a loading prop if we want to render async items
    filter?: React.ComponentProps<typeof CommandPrimitive>["filter"];
    emptyText?: string;
    // valueIcon?: React.ReactNode;
  }
>;

const AutoComplete = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  AutoCompleteProps
>(
  (
    {
      value,
      onValueChange,
      className,
      placeholder,
      children,
      // helperText,
      removeItemsDefaultStyles,
      shouldFilter,
      filter,
      emptyText = "No results found",
      /*
        TODO: There has to be a better way to render this valueIcon, maybe 
        in the future we should expose the Trigger and let the user chooose 
        what to do with it
      */
      // valueIcon,
      ...props
    },
    ref
  ) => {
    const [searchValue, setSearchValue] = React.useState("");
    const [isContentOptionsListOpen, setIsContentOptionsListOpen] =
      React.useState(false);
    const [isUserTyping, setIsUserTyping] = React.useState(false);

    const localInputRef: React.MutableRefObject<HTMLInputElement | null> =
      React.useRef(null);
    const contentOptionsListRef = React.useRef<HTMLDivElement>(null);

    // NOTE: Get all values and labels from the <AutoCompleteItem /> childrens
    const allValuesAndLabels: { value: string; label: string }[] =
      React.useMemo(() => {
        if (!children) return [];
        return getAllValuesAndLabels(children);
      }, [children]);

    const selectedItem = React.useMemo(() => {
      if (!value || allValuesAndLabels.length === 0) return;
      const itemToReturn = allValuesAndLabels.find(
        (item) => item.value === value
      );
      setSearchValue(itemToReturn?.label ?? "");
      return itemToReturn;
    }, [value, allValuesAndLabels]);

    const handleOnSelectItem = (value: string): void => {
      const item = allValuesAndLabels.find((item) => item.value === value);
      onValueChange(value);
      setSearchValue(item?.label ?? "");
      handleOnCloseContentOptionsList();
    };

    const assignRefs = (refToSet: HTMLInputElement | null): void => {
      localInputRef.current = refToSet;
      if (ref) {
        /*
          NOTE: We're handling the ref as a function when it's passed as a callback
          and as a ref object when it's passed via useRef or createRef.
        */
        if (typeof ref === "function") {
          ref(refToSet);
        } else {
          ref.current = refToSet;
        }
      }
    };

    const handleOnCloseContentOptionsList = (): void => {
      setIsContentOptionsListOpen(false);
      setIsUserTyping(false);
    };

    // NOTE: useEffect to scroll to the data-picked=true item inside the contentOptionsListRef
    React.useEffect(() => {
      if (!isContentOptionsListOpen) return;
      // NOTE: "Multithreaded" actions when the contentOptionsListRef is open
      setTimeout(() => {
        if (!contentOptionsListRef.current) return;
        // NOTE: Use picked because selected has a different meaning in cmdk
        const pickedItemElement =
          contentOptionsListRef.current.querySelector("[data-picked=true]");
        if (pickedItemElement) {
          // NOTE: Scroll to the selected item
          pickedItemElement.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant",
          });
        }
      }, 1);
    }, [isContentOptionsListOpen]);

    return (
      <AutoCompleteContext.Provider
        value={{
          selectedValue: value,
          handleOnSelectItem,
          removeItemsDefaultStyles,
        }}
      >
        <CommandPrimitive
          loop
          shouldFilter={shouldFilter ?? isUserTyping}
          filter={filter}
        >
          <PopoverPrimitive.Root open={isContentOptionsListOpen}>
            <div className={cn("relative w-fit", className)}>
              <PopoverPrimitive.Trigger asChild>
                <CommandPrimitive.Input asChild>
                  <div className="relative">
                    {/* {Boolean(valueIcon) && ( */}
                    {/* <Slot className="absolute top-1/2 ml-3 -translate-y-1/2">
                      <MagnifyingGlassIcon />
                    </Slot> */}
                    {/* )} */}
                    <BaseInput
                      placeholder={placeholder}
                      ref={assignRefs}
                      value={searchValue}
                      onChange={(ev) => {
                        setSearchValue(ev.target.value);
                        setIsUserTyping(true);
                      }}
                      onFocus={() => {
                        setIsContentOptionsListOpen(true);
                      }}
                      onBlur={() => {
                        if (!searchValue) {
                          onValueChange("");
                        } else {
                          setSearchValue(selectedItem?.label ?? "");
                        }
                        handleOnCloseContentOptionsList();
                      }}
                      onClick={() => setIsContentOptionsListOpen(true)}
                      onKeyDown={(ev) => {
                        if (ev.key === "Tab") {
                          return;
                        }
                        if (ev.key === "Escape") {
                          handleOnCloseContentOptionsList();
                          return;
                        }
                        setIsContentOptionsListOpen(true);
                      }}
                      autoComplete="off"
                      className={cn(
                        "pr-9",
                        {
                          // "pl-12": Boolean(valueIcon),
                        },
                        className
                      )}
                      {...props}
                    />
                    {/* TODO: Add support to render a different icon */}
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => {
                        setIsContentOptionsListOpen((prev) => !prev);
                        localInputRef.current?.focus();
                      }}
                      onMouseDown={(ev) => ev.preventDefault()}
                      tabIndex={-1}
                    >
                      <CaretDownIcon
                        className={cn(
                          "text-grey-500 group-data-[disabled]:text-grey-300",
                          { "rotate-180": isContentOptionsListOpen }
                        )}
                        width={20}
                        height={20}
                      />
                    </button>
                  </div>
                </CommandPrimitive.Input>
              </PopoverPrimitive.Trigger>
              {/* {Boolean(helperText) && (
                <HelperText
                  className={cn({
                    "text-error": props.state === "error",
                  })}
                >
                  {helperText}
                </HelperText>
              )} */}
            </div>
            <CommandPrimitive.List>
              <PopoverPrimitive.Content
                onOpenAutoFocus={(ev) => ev.preventDefault()}
                className={cn(
                  "overflow-y-auto bg-white shadow-md",
                  "w-[var(--radix-popover-trigger-width)]",
                  "max-h-[calc(var(--radix-popover-content-available-height)-1.5rem)]"
                )}
                align="start"
                ref={contentOptionsListRef}
              >
                <CommandPrimitive.Empty className="typography-body1 relative flex cursor-default select-none items-center p-4 text-grey-400">
                  {emptyText}
                </CommandPrimitive.Empty>
                {/*
                  NOTE: Map the childrens and add a <CommandPrimitive.Group> if the child is just a AutoCompleteItem to avoid an interation issue that cmdk has. 
                */}
                {Boolean(children) &&
                  React.Children.map(children, (child) => {
                    if (React.isValidElement(child)) {
                      if (child.type === AutoCompleteItem) {
                        return (
                          <CommandPrimitive.Group>
                            {/*
                              TODO: There is an issue with React 19 React.cloneElement:
                              React does not recognize the `customLabel` prop on a DOM element.
                            */}
                            {React.cloneElement(child)}
                          </CommandPrimitive.Group>
                        );
                      }
                      return child;
                    }
                  })}
              </PopoverPrimitive.Content>
            </CommandPrimitive.List>
          </PopoverPrimitive.Root>
        </CommandPrimitive>
      </AutoCompleteContext.Provider>
    );
  }
);
AutoComplete.displayName = "AutoComplete";

type AutoCompleteItemProps = React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Item
> & {
  value: string;
  customLabel?: string;
};

const AutoCompleteItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  AutoCompleteItemProps
>(({ className, value, ...props }, ref) => {
  const { selectedValue, handleOnSelectItem, removeItemsDefaultStyles } =
    useAutoCompleteContext();
  return (
    <CommandPrimitive.Item
      ref={ref}
      onMouseDown={(ev) => ev.preventDefault()}
      className={cn(
        "cursor-default",
        !removeItemsDefaultStyles
          ? [
              "relative flex select-none items-center px-4 py-2 outline-none",
              "hover:bg-primary/10",
              "data-[selected=true]:bg-primary/10",
              "data-[picked=true]:bg-primary/20",
              "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 hover:data-[disabled=true]:bg-transparent",
            ]
          : [],
        className
      )}
      onSelect={() => handleOnSelectItem(String(value))}
      data-picked={value === selectedValue}
      {...props}
    />
  );
});
AutoCompleteItem.displayName = "AutoCompleteItem";

const AutoCompleteGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      "typography-caption [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:text-grey-300",
      className
    )}
    {...props}
  />
));
AutoCompleteGroup.displayName = "AutoCompleteGroup";

const AutoCompleteContext = React.createContext<
  AutoCompleteContextProps | undefined
>(undefined);
AutoCompleteContext.displayName = "AutoCompleteContext";
const useAutoCompleteContext = (): AutoCompleteContextProps => {
  const context = React.useContext(AutoCompleteContext);
  if (!context) {
    throw new Error(
      "useAutoCompleteContext must be used within a AutoCompleteContextProvider"
    );
  }
  return context;
};
type AutoCompleteContextProps = {
  selectedValue: AutoCompleteProps["value"];
  handleOnSelectItem: (value: string) => void;
  removeItemsDefaultStyles?: boolean;
};

export default AutoComplete;
export { AutoCompleteGroup, AutoCompleteItem };

// TODO: Is it worth it to move this to another file?
function getAllValuesAndLabels(
  children: React.ReactNode
): { value: string; label: string }[] {
  return React.Children.toArray(children).reduce(
    (acc: { value: string; label: string }[], child) => {
      // NOTE: Check if the child is a valid React element of type AutoCompleteItem
      if (
        React.isValidElement<AutoCompleteItemProps>(child) &&
        child.type === AutoCompleteItem
      ) {
        const { value } = child.props;
        const label = (child.props.customLabel ??
          child.props.children) as string;
        return [...acc, { value, label }];
      }

      // NOTE: Check if the child is a valid React element of type AutoCompleteGroup
      else if (
        React.isValidElement<{ children: React.ReactNode }>(child) &&
        child.type === AutoCompleteGroup
      ) {
        const groupChildren = child.props.children;
        // NOTE: Process each child within the group and accumulate results
        const groupItems = React.Children.toArray(groupChildren).reduce(
          (groupAcc: { value: string; label: string }[], groupChild) => {
            if (
              React.isValidElement<AutoCompleteItemProps>(groupChild) &&
              groupChild.type === AutoCompleteItem
            ) {
              const { value } = groupChild.props;
              const label = (groupChild.props.customLabel ??
                groupChild.props.children) as string;
              groupAcc.push({ value, label });
            }
            return groupAcc;
          },
          []
        );
        // NOTE: Merge group items into main accumulator
        return [...acc, ...groupItems];
      }

      // NOTE: If the child is not a valid React element of type AutoCompleteItem or AutoCompleteGroup, just return the accumulator
      return acc;
    },
    []
  );
}
