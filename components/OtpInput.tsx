"use client";

import {
  Fragment,
  useEffect,
  useRef,
  type ChangeEvent,
  type ClipboardEvent,
  type CSSProperties,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type OtpInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "style" | "disabled" | "maxLength" | "type"
> & {
  numInputs?: number;
  value?: string;
  onChange?: (value: string) => void;
  inputStyle?: CSSProperties;
  shouldAutoFocus?: boolean;
  renderInput?: (
    props: InputHTMLAttributes<HTMLInputElement> & {
      ref: (el: HTMLInputElement | null) => void;
      style: CSSProperties;
    }
  ) => ReactNode;
  isDisabled?: boolean;
};

const OtpInput = ({
  numInputs = 4,
  value = "",
  onChange,
  inputStyle = {},
  shouldAutoFocus = false,
  renderInput,
  isDisabled = false,
  ...rest
}: OtpInputProps) => {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from(
    { length: numInputs },
    (_, index) => value[index] || ""
  );

  useEffect(() => {
    if (shouldAutoFocus) {
      inputsRef.current[0]?.focus();
    }
  }, [shouldAutoFocus]);

  const updateValue = (nextDigits: string[]) => {
    if (!onChange) return;
    onChange(nextDigits.join(""));
  };

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value.replace(/\D/g, "");
    const nextDigits = digits.slice();

    if (!raw) {
      nextDigits[index] = "";
      updateValue(nextDigits);
      return;
    }

    // If several digits are pasted/typed at once, spread them from this box.
    if (raw.length > 1) {
      const remaining = raw.slice(0, numInputs - index).split("");
      remaining.forEach((digit, offset) => {
        nextDigits[index + offset] = digit;
      });
      updateValue(nextDigits);
      const focusIndex = Math.min(index + remaining.length, numInputs - 1);
      inputsRef.current[focusIndex]?.focus();
      return;
    }

    nextDigits[index] = raw;
    updateValue(nextDigits);
    if (index < numInputs - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      const nextDigits = digits.slice();
      nextDigits[index - 1] = "";
      updateValue(nextDigits);
      inputsRef.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputsRef.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < numInputs - 1) {
      event.preventDefault();
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData
      ?.getData("text")
      ?.replace(/\D/g, "")
      ?.slice(0, numInputs);
    if (!pasted) return;
    event.preventDefault();
    const nextDigits = Array.from(
      { length: numInputs },
      (_, index) => pasted[index] || ""
    );
    updateValue(nextDigits);
    inputsRef.current[Math.min(pasted.length, numInputs - 1)]?.focus();
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {digits.map((digit, index) => {
        const inputProps = {
          ...rest,
          ref: (el: HTMLInputElement | null) => {
            inputsRef.current[index] = el;
          },
          type: "text",
          inputMode: "numeric" as const,
          autoComplete: "one-time-code",
          maxLength: 1,
          value: digit,
          disabled: isDisabled,
          "aria-label": `Digit ${index + 1}`,
          style: { ...inputStyle },
          onChange: (event: ChangeEvent<HTMLInputElement>) =>
            handleChange(index, event),
          onKeyDown: (event: KeyboardEvent<HTMLInputElement>) =>
            handleKeyDown(index, event),
          onPaste: handlePaste,
        };

        return (
          <Fragment key={index}>
            {renderInput ? renderInput(inputProps) : <input {...inputProps} />}
          </Fragment>
        );
      })}
    </div>
  );
};

export default OtpInput;
