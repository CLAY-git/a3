Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'出库状态', width:100, sortable:true, align:'center',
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
		}}, field:{name:'v_fyj_entrust_order_out_det__fyj_out_state',type:'string'}},
	{col:{header:'委外单号', width:161, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_order_code',type:'string'}},
	{col:{header:'供应商名称', width:154, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_supplier_name',type:'string'}},
	{col:{header:'物料编码', width:138, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_product_code',type:'string'}},
	{col:{header:'物料名称', width:149, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_product_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_edit_user',type:'string'}},
	{col:{header:'型号', width:132, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:125, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:48, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_unit',type:'string'}},
	{col:{header:'可出货数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_entrust_order_out_det__fyj_use_num',type:'float'}},
	{col:{header:'领料数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_entrust_order_out_det__fyj_pick_num',type:'float'}},
	{col:{header:'已领料数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_entrust_order_out_det__fyj_yet_num',type:'float'}},
	{col:{header:'未领数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_entrust_order_out_det__fyj_not_num',type:'float'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_sales_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_entrust_order_out_det__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_edit_dept',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_supplier_code',type:'string'}},
	{col:{header:'备注', width:169, sortable:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_memo',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_edit_deptid',type:'string'}},
	{col:{header:'物料id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_product_id',type:'string'}},
	{col:{header:'委外单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_order_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_det_id',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_sales_userid',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_supplier_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_fyj_entrust_order_out_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_entrust_order_out_det__fyj_use_sn',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_fyj_entrust_order_out_det'
	};
	
	
	config.eventcfg = {
    //取消按钮
    out_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=out_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state == '2') {
                JxHint.alert("订单已完成不允许取消"); //已取消的不允许生成委外退货单
                return false;
            }
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip42); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	
	 //取消按钮
    return_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state != '3') {
                JxHint.alert(jx.project.tip134); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },

    //生成委外物料出库单
    createEtMatOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外物料出库单,打开委外物料出库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_out';
                var pageParam = {
                    pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=createEtMatOut';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state == '2') {
                JxHint.alert(jx.project.tip138); //已完成的不允许生成委外入库单
                return false;
            }
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip139); //已取消的不允许生成委外入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);

    },

    //生成委外物料退货单
    createEtMatBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外物料出库单,打开委外物料出库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_back';
                var pageParam = {
                    pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=createEtMatBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            var fyj_yet_num = records[i].get('v_fyj_entrust_order_out_det__fyj_yet_num');
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip140); //已取消的不允许生成委外物料退货单
                return false;
            }
            if (fyj_yet_num <= 0) {
                JxHint.alert("已领料数量小于或等于0，不允许生成"); //已出库数小于或等于0，不允许生成
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
};

config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
     event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)||Ext.isEmpty(retData.data) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
         if(retData.destFunId == 'fyj_entrust_mat_out_det'){
            params = 'funid=fyj_entrust_mat_out_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upPrice';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
     });
};
var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_entrust_order_out_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'25\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_entrust_order_out_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
		
	return new Jxstar.GridNode(config);
}