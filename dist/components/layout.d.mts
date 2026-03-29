import * as React from 'react';

interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    subtitle?: string;
    align?: "left" | "center" | "right";
}
declare const SectionTitle: React.ForwardRefExoticComponent<SectionTitleProps & React.RefAttributes<HTMLDivElement>>;

interface SectionContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    background?: "white" | "tropical-bg" | "tropical-card" | "tropical-primary" | "tropical-secondary";
    padding?: "none" | "sm" | "default" | "lg" | "xl";
}
declare const SectionContainer: React.ForwardRefExoticComponent<SectionContainerProps & React.RefAttributes<HTMLDivElement>>;

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "default" | "lg" | "xl" | "full";
}
declare const Container: React.ForwardRefExoticComponent<ContainerProps & React.RefAttributes<HTMLDivElement>>;

export { Container, type ContainerProps, SectionContainer, type SectionContainerProps, SectionTitle, type SectionTitleProps };
