import { Container } from "@/components/shared/container";
import { LoadingState } from "@/components/shared/loading-state";

export default function Loading() {
  return <Container className="py-12"><LoadingState /></Container>;
}
