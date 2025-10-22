Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_work_state = Jxstar.findComboData('fyj_work_state');
	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');
	var Datafyj_in_state = Jxstar.findComboData('fyj_in_state');

	var cols = [
	{col:{header:'状态', width:66, sortable:true, align:'center',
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
		}}, field:{name:'fyj_work_order__fyj_auditing',type:'string'}},
	{col:{header:'生产状态', width:79, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_work_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_work_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_work_state.length; i++) {
				if (Datafyj_work_state[i][0] == value)
					return Datafyj_work_state[i][1];
			}
		}}, field:{name:'fyj_work_order__fyj_work_state',type:'string'}},
	{col:{header:'领料状态', width:67, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_state.length; i++) {
				if (Datafyj_pick_state[i][0] == value)
					return Datafyj_pick_state[i][1];
			}
		}}, field:{name:'fyj_work_order__fyj_pick_state',type:'string'}},
	{col:{header:'入库状态', width:78, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_in_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_in_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_in_state.length; i++) {
				if (Datafyj_in_state[i][0] == value)
					return Datafyj_in_state[i][1];
			}
		}}, field:{name:'fyj_work_order__fyj_in_state',type:'string'}},
	{col:{header:'生产单号', width:142, sortable:true}, field:{name:'fyj_work_order__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:136, sortable:true}, field:{name:'fyj_work_order__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:162, sortable:true}, field:{name:'fyj_work_order__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:142, sortable:true}, field:{name:'fyj_work_order__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:154, sortable:true}, field:{name:'fyj_work_order__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:51, sortable:true}, field:{name:'fyj_work_order__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_work_num',type:'float'}},
	{col:{header:'生产完工数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_yet_num',type:'float'}},
	{col:{header:'生产未完工数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_not_num',type:'float'}},
	{col:{header:'生产入库数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_in_yet_num',type:'float'}},
	{col:{header:'生产未入库数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_in_not_num',type:'float'}},
	{col:{header:'生产部门', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_product_dept',type:'string'}},
	{col:{header:'小组', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_team_name',type:'string'}},
	{col:{header:'工艺路线', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_route_name',type:'string'}},
	{col:{header:'订单号', width:137, sortable:true}, field:{name:'fyj_work_order__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:149, sortable:true}, field:{name:'fyj_work_order__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_order__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:147, sortable:true}, field:{name:'fyj_work_order__fyj_customer_order',type:'string'}},
	{col:{header:'订单数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_order_num',type:'float'}},
	{col:{header:'计划数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_plan_num',type:'float'}},
	{col:{header:'小组id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_team_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_customer_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_order_id',type:'string'}},
	{col:{header:'车间计划id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_plan_id',type:'string'}},
	{col:{header:'工艺路线id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_route_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_work_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_product_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_sales_userid',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_order_det_id',type:'string'}},
	{col:{header:'完工质检数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_quality_num',type:'float'}},
	{col:{header:'生产部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_product_deptid',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_order__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_edit_userid',type:'string'}},
	{col:{header:'质检通过数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_quality_pass_num',type:'float'}},
	{col:{header:'质检返工数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_quality_loss_num',type:'float'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_work_check',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_order__fyj_modify_date',type:'date'}},
	{col:{header:'是否从计划中来', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_is_plan',type:'string'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_order__fyj_before_audit_date',type:'date'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_work_order__fyj_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_order'
	};
	
	
	config.eventcfg = {
    createPick:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_work_state = records[0].get('fyj_work_order__fyj_work_state');
        var fyj_in_state = records[0].get('fyj_work_order__fyj_in_state');
        var fyj_pick_state = records[0].get('fyj_work_order__fyj_pick_state');
        if(fyj_work_state == '3'){
            JxHint.alert(jx.project.tip125);//该生产工单已完工，不能执行
            return false;
        }
        if(fyj_in_state == '3'){
            JxHint.alert(jx.project.tip126);//该生产工单已完成入库，不能执行
            return false;
        }
        if(fyj_pick_state == '3'){
            JxHint.alert(jx.project.tip127);//该生产工单已完成领料，不能执行
            return false;
        }
        var endcall = function(data) {
            var where_sql = data.where_sql;
            //有生成采购单,打开采购单页面
            if (where_sql && where_sql != '') {
                var nodeId='fyj_work_pick';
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
        var params = 'funid=fyj_work_order&eventcode=createPick&keyid='+records[0].get('fyj_work_order__fyj_work_id');
        Request.postRequest(params, endcall);
    },
    createBackQuality: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;

        var fyj_quality_loss_num = records[0].get('fyj_work_order__fyj_quality_loss_num');
        var fyj_work_id = records[0].get('fyj_work_order__fyj_work_id');
        Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function (btn, text) {
            if (btn != 'ok')
                return;
            if (text.length == 0 || isNaN(text) || parseFloat(text) <= 0) {
                JxHint.alert(jx.project.tip118);
                return;
            }
			if(parseFloat(fyj_quality_loss_num)<parseFloat(text)){
				JxHint.alert(jx.project.tip130);
                return;
			}
            //设置请求的参数
            var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&fyj_report_num=' + text + '&pagetype=grid&eventcode=createBackQuality';
            var endcall = function (data) {
                //重新加载数据
                JxHint.alert(jx.req.success);//
            };
            //发送请求
            //alert(params);
            Request.postRequest(params, endcall);
        }, null, null, fyj_quality_loss_num);
    }
 }

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_work_order__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_order__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}