Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'采购状态', width:136, sortable:true, align:'center',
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
		}}, field:{name:'v_fyj_pur_order_det__fyj_sales_state',type:'string'}},
	{col:{header:'货品编码', width:120, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:127, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_product_name',type:'string'}},
	{col:{header:'采购单号', width:172, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_order_code',type:'string'}},
	{col:{header:'供应商编码', width:128, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_supplier_code',type:'string'}},
	{col:{header:'供应商名称', width:127, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_supplier_name',type:'string'}},
	{col:{header:'默认仓库', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_house_name',type:'string'}},
	{col:{header:'单位', width:48, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_unit',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'采购数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_order_num',type:'float'}},
	{col:{header:'已入库数量', width:120, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'未入库数量', width:136, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_not_num',type:'float'}},
	{col:{header:'单价', width:70, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:83, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_pur_order_det__fyj_not_money',type:'float'}},
	{col:{header:'预计交货日期', width:157, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_pur_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'完结时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_pur_order_det__fyj_finish_date',type:'date'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:139, sortable:true}, field:{name:'v_fyj_pur_order_det__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_pur_order_det__fyj_edit_date',type:'date'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_sales_userid',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_supplier_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_product_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_edit_userid',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_order_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_edit_deptid',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_house_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_src_id',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_src_det_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_use_shelf',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_fyj_pur_order_det__fyj_shelf_life',type:'int'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_product_barcode',type:'string'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_product_type',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_pur_order_det__fyj_product_size',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_pur_order_det_qry'
	};
	
	
	config.eventcfg = {
    createPurIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_in';
                var pageParam = {
                    
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    isQuery:'1',
                    pageType: 'grid',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=createPurIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '2') {
                JxHint.alert(jx.project.tip12); //已完成的不允许生成入库单
                return false;
            }
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip13); //已取消的不允许生成入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createPurBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var back_where_sql = data.back_where_sql;
            //有生成入库单,打开入库单页面
            if (back_where_sql && back_where_sql != '') {
                var nodeId = 'fyj_pur_back';
                var pageParam = {
                    whereSql: back_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=createPurBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var yet_num = records[i].get('v_fyj_pur_order_det__fyj_yet_num');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip14); //已取消的不允许生成退货单
                return false;
            }
            if (parseFloat(yet_num) <= 0) {
                JxHint.alert(jx.project.tip15); //需入库后才允许退货
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip16); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    return_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state != '3') {
                JxHint.alert(jx.project.tip134); //未取消的数据不能撤回取消
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_pur_order_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'1\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_pur_order_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
		
	return new Jxstar.GridNode(config);
}