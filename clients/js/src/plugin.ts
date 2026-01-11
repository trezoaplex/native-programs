import { UmiPlugin } from '@trezoaplex-foundation/umi';
import { createSystemProgramProgram } from './systemProgram';

export const nativePrograms = (): UmiPlugin => ({
  install(umi) {
    umi.programs.add(createSystemProgramProgram(), false);
  },
});
