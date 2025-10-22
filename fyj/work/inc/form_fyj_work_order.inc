config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;
    var page = formNode.page;
    var txtfyj_work_num = myForm.findField('fyj_work_order__fyj_work_num');
    txtfyj_work_num.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_work_num = myForm.findField('fyj_work_order__fyj_work_num').getValue();
        myForm.findField('fyj_work_order__fyj_not_num').setValue(fyj_work_num);
        myForm.findField('fyj_work_order__fyj_in_not_num').setValue(fyj_work_num);
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var subps = self.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        var subps = self.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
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

config.eventcfg = {

    reloadPick: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&pagetype=form&eventcode=reloadPick';

        var endcall = function (data) {
            //重新加载数据
            var subps = self.page.subgrids;
            if (subps == null || subps.length == 0)
                return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(params, endcall);

    },
	
    reloadProcess: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&pagetype=form&eventcode=reloadProcess';

        var endcall = function (data) {
            //重新加载数据
            var subps = self.page.subgrids;
            if (subps == null || subps.length == 0)
                return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(params, endcall);

    },
    createPick: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_state = myform.get("fyj_work_order__fyj_work_state");
        var fyj_in_state = myform.get("fyj_work_order__fyj_in_state");
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var fyj_pick_state = myform.get("fyj_work_order__fyj_pick_state");
        if (fyj_work_state == '3') {
            JxHint.alert(jx.project.tip125); //该生产工单已完工，不能执行
            return false;
        }
        if (fyj_in_state == '3') {
            JxHint.alert(jx.project.tip126); //该生产工单已完成入库，不能执行
            return false;
        }
        if (fyj_pick_state == '3') {
            JxHint.alert(jx.project.tip127); //该生产工单已完成领料，不能执行
            return false;
        }
        var params = 'funid=fyj_work_order&keyid=' + fyj_work_id + '&pagetype=form&eventcode=createPick';

        var endcall = function (data) {
            var where_sql = data.where_sql;
            //有生成采购单,打开采购单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_pick';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        Request.postRequest(params, endcall);

    }
};
