Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'状态', width:77, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_sales_order__fyj_auditing',type:'string'}},
	{col:{header:'完成状态', width:85, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'fyj_sales_order__fyj_sales_state',type:'string'}},
	{col:{header:'订单号', width:152, sortable:true}, field:{name:'fyj_sales_order__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:114, sortable:true}, field:{name:'fyj_sales_order__fyj_customer_name',type:'string'}},
	{col:{header:'客户订单号', width:191, sortable:true}, field:{name:'fyj_sales_order__fyj_customer_order',type:'string'}},
	{col:{header:'业务员', width:107, sortable:true}, field:{name:'fyj_sales_order__fyj_sales_user',type:'string'}},
	{col:{header:'总金额', width:122, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order__fyj_total_money',type:'float'}},
	{col:{header:'预计交货日期', width:184, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order__fyj_delivery_date',type:'date'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order__fyj_customer_code',type:'string'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order__fyj_not_money',type:'float'}},
	{col:{header:'已开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order__fyj_invoice_yet_money',type:'float'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_order_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_edit_deptid',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_customer_id',type:'string'}},
	{col:{header:'系统生成编码', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_sales_order__system_create_code',type:'int'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order__fyj_modify_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_sales_order__fyj_before_audit_date',type:'date'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_sales_order__fyj_audit_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order__fyj_modify_userid',type:'string'}},
	{col:{header:'未开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order__fyj_invoice_not_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_sales_order__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:139, sortable:true}, field:{name:'fyj_sales_order__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:203, sortable:true}, field:{name:'fyj_sales_order__fyj_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sales_order'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}