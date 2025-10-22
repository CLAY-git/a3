config.eventcfg = {
    revokeOrder: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            var endcall = function (data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_sales_order&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) {
                params += '&keyid=' + records[i].get('fyj_sales_order__fyj_order_id');
                var auditing = records[i].get('fyj_sales_order__fyj_auditing');
                if (auditing != '3') {
                    JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
                    return;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    createProductOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_product_out';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order&eventcode=createProductOut';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_sales_order__fyj_order_id');
            var auditing = records[i].get('fyj_sales_order__fyj_auditing');
            if (auditing != '1' && auditing != '3') {
                JxHint.alert(jx.project.tip111); //单据未提交或未审核，不能执行
                return;
            }
            var state = records[i].get('fyj_sales_order__fyj_sales_state');
            if (state == '2') {
                JxHint.alert(jx.project.tip38); //已完成的不允许生成销售出库单
                return false;
            }
            if (state == '3') {
                JxHint.alert(jx.project.tip39); //已取消的不允许生成销售出库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createSalesBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_sales_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_sales_order&eventcode=createSalesBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_sales_order__fyj_order_id');
            var auditing = records[i].get('fyj_sales_order__fyj_auditing');
            if (auditing != '1' && auditing != '3') {
                JxHint.alert(jx.project.tip111); //单据未提交或未审核，不能执行
                return;
            }
            var state = records[i].get('fyj_sales_order__fyj_sales_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip40); //已取消的不允许生成销售退货单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	createSalesInvoice: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var where_sql = data.where_sql;
            //有生成入库单,打开入库单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_sales_order_invoice';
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
        var params = 'funid=fyj_sales_order&eventcode=createSalesInvoice';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_sales_order__fyj_order_id');
            var auditing = records[i].get('fyj_sales_order__fyj_auditing');
            if (auditing != '1' && auditing != '3') {
                JxHint.alert(jx.project.tip111); //单据未提交或未审核，不能执行
                return;
            }
            var state = records[i].get('fyj_sales_order__fyj_sales_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip191); //订单已取消，不能执行
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}
