config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    var fyj_quality_num = myForm.findField('fyj_entrust_quality__fyj_quality_num');
    var fyj_pass_num = myForm.findField('fyj_entrust_quality__fyj_pass_num');
    var fyj_rejects_num = myForm.findField('fyj_entrust_quality__fyj_rejects_num');
    var fyj_quality_result = myForm.findField('fyj_entrust_quality__fyj_quality_result');
    var fyj_sentence_result = myForm.findField('fyj_entrust_quality__fyj_sentence_result');
    var fyj_receive_num = myForm.findField('fyj_entrust_quality__fyj_receive_num');
    var fyj_rework_num = myForm.findField('fyj_entrust_quality__fyj_rework_num');

    fyj_quality_num.on('change', function (field) {
        var fyj_quality_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_quality_num').getValue());
        var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
        var fyj_rejects_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_rejects_num').getValue());
        if (fyj_quality_num > fyj_report_num) {
            JxHint.alert(jx.project.tip119); //质检数量不能大于报检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_quality_num').setValue('');
            return false;
        }
        var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
        if (fyj_pass_num < 0) {
            JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_quality_num').setValue('');
            return false;
        }
        myForm.findField('fyj_entrust_quality__fyj_pass_num').setValue(fyj_pass_num);
        var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
        fyj_pass_rate = fyj_pass_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_pass_rate').setValue(fyj_pass_rate);
        var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
        fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
    });

    fyj_pass_num.on('change', function (field) {
        var fyj_quality_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_quality_num').getValue());
        var fyj_pass_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_pass_num').getValue());
        if (fyj_pass_num > fyj_quality_num) {
            JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_pass_num').setValue('');
            return false;
        }
        var fyj_rejects_num = fyj_quality_num - fyj_pass_num;
        myForm.findField('fyj_entrust_quality__fyj_rejects_num').setValue(fyj_rejects_num);
        var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
        fyj_pass_rate = fyj_pass_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_pass_rate').setValue(fyj_pass_rate);
        var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
        fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
        var fyj_sentence_result = myForm.findField('fyj_entrust_quality__fyj_sentence_result').getValue();
        if (fyj_sentence_result == '1') {
            var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
            var fyj_receive_num = fyj_report_num - fyj_rejects_num;
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rejects_num);
        }
    });

    fyj_rejects_num.on('change', function (field) {
        var fyj_quality_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_quality_num').getValue());
        var fyj_rejects_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_rejects_num').getValue());
        if (fyj_rejects_num > fyj_quality_num) {
            JxHint.alert(jx.project.tip121); //不良数量不能大于质检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_rejects_num').setValue('');
            return false;
        }
        var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
        myForm.findField('fyj_entrust_quality__fyj_pass_num').setValue(fyj_pass_num);
        var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
        fyj_pass_rate = fyj_pass_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_pass_rate').setValue(fyj_pass_rate);
        var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
        fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
        myForm.findField('fyj_entrust_quality__fyj_rejects_rate').setValue(fyj_rejects_rate);
        var fyj_sentence_result = myForm.findField('fyj_entrust_quality__fyj_sentence_result').getValue();
        if (fyj_sentence_result == '1') {
            var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
            var fyj_receive_num = fyj_report_num - fyj_rejects_num;
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rejects_num);
        }
    });

    fyj_quality_result.on('change', function (field) {
        var fyj_quality_result = myForm.findField('fyj_entrust_quality__fyj_quality_result').getValue();
        var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
        if (fyj_quality_result == '1') {
            myForm.findField('fyj_entrust_quality__fyj_sentence_result').setValue("1");

            var fyj_rejects_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_rejects_num').getValue());
            var fyj_receive_num = fyj_report_num - fyj_rejects_num;
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rejects_num);
        } else if (fyj_quality_result == '2') {
            myForm.findField('fyj_entrust_quality__fyj_sentence_result').setValue("4");
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue('0');
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_report_num);
        }
    });

    fyj_sentence_result.on('change', function (field) {
        var fyj_sentence_result = myForm.findField('fyj_entrust_quality__fyj_sentence_result').getValue();
        var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
        if (fyj_sentence_result == '1') {
            var fyj_rejects_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_rejects_num').getValue());
            var fyj_receive_num = fyj_report_num - fyj_rejects_num;
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rejects_num);
        } else if (fyj_sentence_result == '4') {
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue('0');
            myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_report_num);
        }
    });

    fyj_receive_num.on('change', function (field) {
        var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
        var fyj_receive_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_receive_num').getValue());
        var fyj_rework_num = fyj_report_num - fyj_receive_num;
        if (fyj_receive_num > fyj_report_num) {
            JxHint.alert(jx.project.tip122); //接收数量不能大于报检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue('');
            return false;
        }
        myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
        myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rework_num);
    });

    fyj_rework_num.on('change', function (field) {
        var fyj_report_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_report_num').getValue());
        var fyj_rework_num = parseFloat(myForm.findField('fyj_entrust_quality__fyj_rework_num').getValue());
        var fyj_receive_num = fyj_report_num - fyj_rework_num;
        if (fyj_rework_num > fyj_report_num) {
            JxHint.alert(jx.project.tip123); //返工数量不能大于报检数量，不能执行
            myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue('');
            return false;
        }
        myForm.findField('fyj_entrust_quality__fyj_receive_num').setValue(fyj_receive_num);
        myForm.findField('fyj_entrust_quality__fyj_rework_num').setValue(fyj_rework_num);
    });
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};
